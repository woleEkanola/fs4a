import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getProductByNameSchema } from "@/lib/models/validation-schema";

export async function POST (
  req: NextRequest
) {
  const validation = getProductByNameSchema.safeParse(await req.json());

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues },
      { status: 400 }
    );
  }

  const product = await prisma.product.findFirst({
    where: { name: validation.data.name },
    include: {result: {include: {test: true, product: true, line: true}}, batch: {include: {result: {where: {deleted_at: null}, include: {line: true}} }}}
  });

  if(product){
    return NextResponse.json(product)
  }else{
    return NextResponse.json(null);
  }

}
