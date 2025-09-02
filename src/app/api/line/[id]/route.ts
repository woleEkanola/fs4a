import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { updateLineSchema } from "@/lib/models/validation-schema";

export async function DELETE (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const deletedLine = await prisma.line.delete({ where: { id } });

  return NextResponse.json(deletedLine);
}

export async function PATCH (
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
    const validation = updateLineSchema.safeParse(await req.json());
  
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues },
        { status: 400 }
      );
    }

  const updateLine = await prisma.line.update({
     where: { id },
     data: {
      name: validation.data.name,
      description: validation.data.description,
      data_type: validation.data.data_type,
      intl_threshold: validation.data.intl_threshold,
      priority_level: validation.data.priority_level
     } 
    });

  return NextResponse.json(updateLine);
}
