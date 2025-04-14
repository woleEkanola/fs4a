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

// export async function POST (req: NextRequest) {
//   try {
//     const validation = questionSchema.safeParse(await req.json());

//     if (!validation.success) {
//       return NextResponse.json({ error: validation.error.issues }, { status: 400 });
//     }

//     const question = await prisma.questions.create({
//       data: {
//         name: validation.data.name,
//         description: validation.data.description,
//         data_type: validation.data.data_type,
//         feedback_id: validation.data.feedback_id,
//       }
//     });

//     return NextResponse.json(question);
//   } catch (error) {
//     console.error("Error in POST request:", error);

//     return NextResponse.json({ error: "Internal server error" }, { status: 500 });
//   }
// }

export async function POST(req: NextRequest) {
  try {
    const validation = questionSchema.safeParse(await req.json())

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues }, 
        { status: 400 }
      )
    }

    const { 
      text, 
      type, 
      isRequired, 
      allowMultiple,
      options, 
      feedback_id, 
      description 
    } = validation.data

    // Create the question in the database
    const question = await prisma.questions.create({
      data: {
        name: text,
        type,
        is_required: isRequired,
        allow_multiple: allowMultiple,
        options: options ? JSON.stringify(options) : undefined, // Convert options array to JSON string
        data_type: type?.toLowerCase() ?? "", // Maintain backwards compatibility
        feedback_id,
        description,
      },
    })

    return NextResponse.json({
      message: "Question created successfully",
      data: question
    })

  } catch (error) {
    console.error("Error creating question:", error)
    
    // Check if error is a Prisma error
    // if (error.code === 'P2003') {
    //   return NextResponse.json(
    //     { error: "Invalid feedback ID provided" }, 
    //     { status: 400 }
    //   )
    // }

    return NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    )
  }
}
