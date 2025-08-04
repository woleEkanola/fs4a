import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const productId = params.id;

    // Get all feedback responses for the product
    const feedbackResponses = await prisma.feedbackResponse.findMany({
      where: {
        product_id: productId,
        deleted_at: null,
      },
      include: {
        question: true,
        feedback: true,
        batch: true,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    // Get all unique questions for this product
    const questions = await prisma.questions.findMany({
      where: {
        feedback: {
          feedbackResponse: {
            some: {
              product_id: productId,
              deleted_at: null,
            },
          },
        },
        deleted_at: null,
      },
      orderBy: {
        created_at: 'asc',
      },
    });

    // Group responses by batch and create a matrix
    const batchResponses = new Map();
    
    feedbackResponses.forEach((response) => {
      const batchId = response.batch_id;
      const questionId = response.question_id;
      
      if (!batchResponses.has(batchId)) {
        batchResponses.set(batchId, {
          batch_id: batchId,
          batch_name: response.batch.name,
          feedback_name: response.feedback.name,
          created_at: response.created_at,
          responses: new Map(),
        });
      }
      
      batchResponses.get(batchId).responses.set(questionId, {
        value: response.value,
        comment: response.comment,
        question_name: response.question.name,
        question_type: response.question.type,
      });
    });

    // Convert to the format needed for the table
    const tableData = Array.from(batchResponses.values()).map((batchData) => {
      const row: any = {
        batch_id: batchData.batch_id,
        batch_name: batchData.batch_name,
        feedback_name: batchData.feedback_name,
        created_at: batchData.created_at,
      };

      // Add question responses as columns
      questions.forEach((question) => {
        const response = batchData.responses.get(question.id);
        row[`question_${question.id}`] = response ? response.value : '';
        row[`comment_${question.id}`] = response ? response.comment : '';
      });

      return row;
    });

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