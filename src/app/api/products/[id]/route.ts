import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { singleIdSchema, updateProductSchema } from "@/lib/models/validation-schema";

export async function PATCH (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const validation = updateProductSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  const updatedBook = await prisma.product.update({
    where: { id },
    data: validation.data,
  });

  return NextResponse.json(updatedBook);
}

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const deletedProduct = await prisma.product.update({
    where: { id },
    data: { deleted_at: new Date() },
  });

  return NextResponse.json(deletedProduct);
}

export async function POST (req: NextRequest, { params }: { params: { id: string } }) {

  try {
      const validation = singleIdSchema.safeParse(await req.json());

      if (!validation.success) {
        return NextResponse.json(
          { error: validation.error.issues },
          { status: 400 }
        );
      }
    
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: "Product Id not found" }, { status: 400 });
    }

    const product = await prisma.product.findFirst({ where: { id: validation.data.id }, include: { batch: { orderBy: { latest: 'desc' } }, result: {include: {line: true, test: true}} } });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET (req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: "Product Id not found" }, { status: 400 });
    }

    const product = await prisma.product.findFirst({ where: { id: id }, include: { batch: { where: {latest: true}, include: {result: {include: {test: true, product: true, line: true}}} } } });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error in POST request:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
