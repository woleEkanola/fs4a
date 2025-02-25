import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { latestBatchSchema, latestFeedbackSchema } from "@/lib/models/validation-schema";

export async function POST (
  req: NextRequest,
) {
  const validation = latestFeedbackSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  await prisma.feedback.updateMany({
    where: {
      deleted_at: null
    },
    data: {
      latest: false
    }
  });

  const updateFeedback = await prisma.feedback.update({
    where: { id: validation.data.id },
    data: {latest: true}
  });

  return NextResponse.json(updateFeedback);
}