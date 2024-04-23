import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { latestBatchSchema } from "@/lib/models/validation-schema";

export async function PATCH (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const validation = latestBatchSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  await prisma.batch.updateMany({
    where: {
      product_id: validation.data.product_id
    },
    data: {
      latest: false
    }
  });

  const updateBatch = await prisma.batch.update({
    where: { id },
    data: {latest: validation.data.latest}
  });

  return NextResponse.json(updateBatch);
}