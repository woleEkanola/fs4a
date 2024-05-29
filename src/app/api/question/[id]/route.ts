import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const deletedQuestion = await prisma.questions.delete({ where: { id } });

  return NextResponse.json(deletedQuestion);
}