import { NextResponse } from "next/server";
import { ApiResponse } from "@/types/api.types";

export async function POST() {
  const response = NextResponse.json<ApiResponse>({
    success: true,
    message: "Logged out",
  });
  response.cookies.set("token", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
  return response;
}
