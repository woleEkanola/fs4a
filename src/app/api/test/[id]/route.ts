import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { updateTestSchema } from "@/lib/models/validation-schema";

export async function PATCH (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const validation = updateTestSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  const updateTest = await prisma.test.update({
    where: { id },
    data: validation.data,
  });

  return NextResponse.json(updateTest);
}

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const deletedTest = await prisma.test.update({
    where: { id },
    data: { deleted_at: new Date() },
  });

  return NextResponse.json(deletedTest);
}

export async function POST (req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const test = await prisma.test.findFirst({ where: { id: id }, include: { lines: true } });

    return NextResponse.json(test);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
