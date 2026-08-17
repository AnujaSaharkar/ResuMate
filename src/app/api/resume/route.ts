import { getCurrentUser } from "@/lib/getCurrentUser";
import { connectDB } from "@/lib/mongodb";
import ResumeModel from "@/models/Resume.model";
import { ApiResponse } from "@/types/api.types";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const userId = await getCurrentUser();

    const resumes = await ResumeModel.find({ user_id: userId })
      .select("_id title summary personalInfo createdAt updatedAt")
      .sort({ updatedAt: -1 });

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "Resumes fetched successfully",
        data: { resumes },
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("error in list resumes api", error);

    const message = error instanceof Error && error.message === "Unauthorized"
      ? "Unauthorized"
      : "Something went wrong";
    const status = message === "Unauthorized" ? 401 : 500;

    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message,
      },
      { status }
    );
  }
}
