import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { feedbackResponseSchema, resultSchema } from "@/lib/models/validation-schema";

export async function GET () {
  try {
    const results = await prisma.feedbackResponse.findMany({ where: { deleted_at: null }, include: {product: true, batch: true, question: true} });

    return NextResponse.json(results);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = feedbackResponseSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const results = [];

    for (const line of validation.data.questions) {
      const result = await prisma.feedbackResponse.create({
        data: {
          product_id: validation.data.product_id,
          feedback_id: validation.data.feedback_id,
          batch_id: validation.data.batch_id,
          question_id: line.question_id,
          value: line.value,
          comment: line.comment ?? "No comments"
        }
      });

      results.push(result);
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

