import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { resultSchema } from "@/lib/models/validation-schema";
import { evaluateResultRating, evaluateTestResultRating } from "@/lib/utils";

export async function GET () {
  try {
    const results = await prisma.result.findMany({ where: { deleted_at: null }, include: {product: true, test: true, line: true} });

    return NextResponse.json(results);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = resultSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const results = [];

    for (const line of validation.data.lines) {
      const currentLine = await prisma.line.findUnique({where: {id: line.line_id}})
      if (!currentLine) {
        return NextResponse.json({ error: "Line was not found" }, { status: 400 });
      }
      const result = await prisma.result.create({
        data: {
          product_id: validation.data.product_id,
          test_id: validation.data.test_id,
          batch_id: validation.data.batch_id,
          line_id: line.line_id,
          value: line.value,
          rating: evaluateTestResultRating(currentLine.data_type, currentLine.project_threshold!, line.value),
          intl_rating: evaluateTestResultRating(currentLine.data_type, currentLine.intl_threshold!, line.value),
          comment: line.comment ?? "No comments"
        }
      });

      results.push(result);
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

