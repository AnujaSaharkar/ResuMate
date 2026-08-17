import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { RegisterBody } from "@/types/User.types";
import { ApiResponse } from "@/types/api.types";
import UserModel from "@/models/User.model";
import { generateToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body: RegisterBody = await req.json();

    const { name, email, password, mobile } = body;

    if (!name || !email || !password) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "All fields are required",
        },
        {
          status: 400,
        }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Please enter a valid email address",
        },
        {
          status: 400,
        }
      );
    }

    // Password length validation (clean 400 instead of Mongoose 500)
    if (password.length < 6) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Password must be at least 6 characters long",
        },
        {
          status: 400,
        }
      );
    }

    // Mobile number validation
    if (mobile && mobile.length !== 10) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Mobile number must be exactly 10 digits",
        },
        {
          status: 400,
        }
      );
    }

    const isExisted = await UserModel.findOne({ email });

    if (isExisted) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "User already exists",
        },
        {
          status: 409,
        }
      );
    }

    // User doesn't exist, so create a new user
    const newUser = await UserModel.create({
      name,
      email,
      password,
      mobile,
    });

    const token = generateToken({
      userId: newUser._id.toString(),
    });

    const response = NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "User registered successfully",
        data: {
          user: {
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
          },
        },
      },
      {
        status: 201,
      }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    return response;
  } catch (err: unknown) {
    console.error("Error in registration:", err);
    const errorMessage = err instanceof Error ? err.message : "Internal server error";

    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message: errorMessage,
      },
      {
        status: 500,
      }
    );
  }
}