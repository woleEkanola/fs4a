import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { questionSchema } from "@/lib/models/validation-schema";

export async function GET () {
  try {
    const questions = await prisma.questions.findMany({ where: { deleted_at: null } });

    return NextResponse.json(questions);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = questionSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const question = await prisma.questions.create({
      data: {
        name: validation.data.name,
        description: validation.data.description,
        data_type: validation.data.data_type,
        feedback_id: validation.data.feedback_id,
      }
    });

    return NextResponse.json(question);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
