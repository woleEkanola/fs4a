import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { updateFeedbackSchema } from "@/lib/models/validation-schema";

export async function PATCH (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const validation = updateFeedbackSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  const updateFeedback = await prisma.feedback.update({
    where: { id },
    data: validation.data,
  });

  return NextResponse.json(updateFeedback);
}

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const deletedFeedback = await prisma.feedback.update({
    where: { id },
    data: { deleted_at: new Date() },
  });

  return NextResponse.json(deletedFeedback);
}

export async function POST (req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const feedback = await prisma.feedback.findFirst({ where: { id: id }, include: { questions: {orderBy: {
      created_at: 'desc', // or 'desc' if you want newest first
    },} } });

    return NextResponse.json(feedback);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
