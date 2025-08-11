import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const productId = params.id;

    // 1. Get the latest feedback (global latest) and include its questions
    const latestFeedback = await prisma.feedback.findFirst({
      where: {
        // product_id: productId,
        latest: true,
        deleted_at: null,
      },
      orderBy: {
        created_at: 'desc',
      },
      include: {
        questions: true,
        feedbackResponse: true,
      },
    });

    if (!latestFeedback) {
      return NextResponse.json({ questions: [], responses: [] });
    }

    // 2. Get all feedbackResponses for this feedback and product
    const feedbackResponses = await prisma.feedbackResponse.findMany({
      where: {
        product_id: productId,
        feedback_id: latestFeedback.id,
        deleted_at: null,
      },
      include: {
        batch: true,
        question: true,
      },
      orderBy: {
        created_at: 'asc',
      },
    });

    // 3. Cluster responses by batch and submission time window so each row contains all answers in a single submission
    //    We use a small threshold to group the per-question inserts from one submission together
    const SUBMISSION_TIME_WINDOW_MS = 2000; // 2 seconds window

    type GroupKey = string; // `${batch_id}_${index}`
    interface GroupRow {
      batch_id: string;
      batch_name: string;
      created_at: Date; // first item time in the group
      responsesByQuestionId: Record<string, string>;
    }

    const groups = new Map<GroupKey, GroupRow>();

    // Track last timestamp per batch to decide when to start a new group
    const lastTimestampPerBatch = new Map<string, { lastTime: number; index: number }>();

    for (const resp of feedbackResponses) {
      const batchId = resp.batch_id;
      const createdMs = resp.created_at.getTime();
      const tracker = lastTimestampPerBatch.get(batchId);

      let groupIndex: number;
      if (!tracker) {
        groupIndex = 0;
        lastTimestampPerBatch.set(batchId, { lastTime: createdMs, index: groupIndex });
      } else {
        const isSameSubmission = createdMs - tracker.lastTime <= SUBMISSION_TIME_WINDOW_MS;
        groupIndex = isSameSubmission ? tracker.index : tracker.index + 1;
        lastTimestampPerBatch.set(batchId, { lastTime: createdMs, index: groupIndex });
      }

      const key: GroupKey = `${batchId}_${groupIndex}`;
      if (!groups.has(key)) {
        groups.set(key, {
          batch_id: batchId,
          batch_name: resp.batch?.name || '',
          created_at: resp.created_at,
          responsesByQuestionId: {},
        });
      }

      const row = groups.get(key)!;
      // Keep earliest created_at in the group as the row time
      if (resp.created_at < row.created_at) {
        row.created_at = resp.created_at;
      }
      row.responsesByQuestionId[resp.question_id] = resp.value;
    }

    // 4. Build columns (questions for this feedback)
    const questions = latestFeedback.questions.map((q) => ({
      id: q.id,
      name: q.name,
      type: q.type,
    }));

    // 5. Build table rows by pivoting question ids to columns
    const tableData = Array.from(groups.values()).map((row) => {
      const out: any = {
        batch_id: row.batch_id,
        batch_name: row.batch_name,
        created_at: row.created_at,
      };
      for (const q of questions) {
        out[q.id] = row.responsesByQuestionId[q.id] || '';
      }
      return out;
    })
    .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return NextResponse.json({
      questions,
      responses: tableData,
    });
  } catch (error) {
    console.error("Error in GET request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
} 