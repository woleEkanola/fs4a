import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { feedbackSchema, testSchema } from "@/lib/models/validation-schema";

export async function GET () {
  try {
    const feedbacks = await prisma.feedback.findMany({ where: { deleted_at: null }, include: { questions: true } });

    return NextResponse.json(feedbacks);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = feedbackSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const feedback = await prisma.feedback.create({ data: { name: validation.data.name, description: validation.data.description } });

    return NextResponse.json(feedback);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
