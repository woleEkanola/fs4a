import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { testSchema } from "@/lib/models/validation-schema";

export async function GET () {
  try {
    const tests = await prisma.test.findMany({ where: { deleted_at: null }, include: { lines: true } });

    return NextResponse.json(tests);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = testSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const test = await prisma.test.create({ data: { name: validation.data.name, description: validation.data.description, resultThreshold: validation.data.resultThreshold } });

    return NextResponse.json(test);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
