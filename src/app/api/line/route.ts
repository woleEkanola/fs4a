import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { lineSchema } from "@/lib/models/validation-schema";

export async function GET () {
  try {
    const lines = await prisma.line.findMany({ where: { deleted_at: null } });

    return NextResponse.json(lines);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = lineSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const product = await prisma.line.create({
      data: {
        name: validation.data.name,
        description: validation.data.description,
        data_type: validation.data.data_type,
        intl_threshold: validation.data.intl_threshold,
        project_threshold: Number(((validation.data.intl_threshold ?? 0) / 2).toFixed(2)),
        priority_level: validation.data.priority_level,
        test_id: validation.data.test_id,
        options: validation.data.options,
        good: validation.data.good,
        bad: validation.data.bad,
        great: validation.data.great,
      }
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
