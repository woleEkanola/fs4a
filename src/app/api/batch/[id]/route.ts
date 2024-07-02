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

  const deleteBatch = await prisma.batch.delete({
    where: { id },
  });

  return NextResponse.json(deleteBatch);
}

export async function POST (req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: "Batch Id not found" }, { status: 400 });
    }

    const batch = await prisma.batch.findFirst({ where: { id: id }, include: { result: {where: { deleted_at: null }, include: {test: true, product: true, line: true}}} });

    return NextResponse.json(batch);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
