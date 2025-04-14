import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { questionSchema } from "@/lib/models/validation-schema";

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const deletedQuestion = await prisma.questions.delete({ where: { id } });

  return NextResponse.json(deletedQuestion);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const questionId = params.id
    const validation = questionSchema.safeParse(await req.json())

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 })
    }

    const { text, type, isRequired, options, feedback_id, description } = validation.data

    // Check if question exists
    const existingQuestion = await prisma.questions.findUnique({
      where: { id: questionId },
    })

    if (!existingQuestion) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 })
    }

    // Update the question in the database
    const updatedQuestion = await prisma.questions.update({
      where: { id: questionId },
      data: {
        name: text,
        type,
        is_required: isRequired,
        options: options ? JSON.stringify(options) : undefined,
        data_type: type?.toLowerCase() ?? "",
        feedback_id,
        description,
      },
    })

    return NextResponse.json({
      message: "Question updated successfully",
      data: updatedQuestion,
    })
  } catch (error) {
    console.error("Error updating question:", error)

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}