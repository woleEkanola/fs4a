import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { batchSchema } from "@/lib/models/validation-schema";

export async function GET () {
  try {
    const products = await prisma.batch.findMany({ where: { deleted_at: null }, orderBy: { updated_at: 'desc' } });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Error in GET request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST (req: NextRequest) {
  try {
    const validation = batchSchema.safeParse(await req.json());

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues }, { status: 400 });
    }

    const batch = await prisma.batch.create({ data: { name: validation.data.name, description: validation.data.description, product_id: validation.data.product_id } });

    return NextResponse.json(batch);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
