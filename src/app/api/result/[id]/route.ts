import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const deletedResult = await prisma.result.update({
    where: { id },
    data: { deleted_at: new Date() },
  });

  if (!deletedResult) {
    return NextResponse.json("result not found", { status: 400 });
  }

  return NextResponse.json(deletedResult);
}

export async function POST (req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const result = await prisma.result.findFirst({ where: { id: id }, include: {line: true} });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
