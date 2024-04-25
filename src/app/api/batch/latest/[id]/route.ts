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

  export async function POST ( req: NextRequest, { params }: { params: { id: string } } ) {
    
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: "Product Id not found" }, { status: 400 });
    }

  try {

    const batch = await prisma.batch.findFirst({ where: { product_id: id, latest: true } });

    if (!batch) {
      return NextResponse.json({ error: "batch not found" }, { status: 400 });
    }

    return NextResponse.json(batch);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}