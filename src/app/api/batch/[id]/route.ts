import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { updateBatchSchema } from "@/lib/models/validation-schema";

export async function PATCH (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const validation = updateBatchSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  const updateBatch = await prisma.batch.update({
    where: { id },
    data: validation.data,
  });

  return NextResponse.json(updateBatch);
}

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const deleteBatch = await prisma.batch.update({
    where: { id },
    data: { deleted_at: new Date() },
  });

  return NextResponse.json(deleteBatch);
}
