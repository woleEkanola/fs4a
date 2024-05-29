import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";


export async function POST (req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: "Batch Id not found" }, { status: 400 });
    }

    const batch = await prisma.batch.findMany({ where: { product_id: id }, include: { result: {include: {test: true, product: true, line: true}}} });

    return NextResponse.json(batch);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
