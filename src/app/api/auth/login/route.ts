import { NextRequest , NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { LoginBody } from "@/types/User.types";
import { ApiResponse } from "@/types/api.types";
import UserModel from "@/models/User.model";
import { generateToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
    try{
        await connectDB()
        const body: LoginBody = await req.json()

        const {  email, password} = body

        if( !email || !password){
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'All fields are required'
            }, {
                status: 400
            })
        }

        // Basic email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Please enter a valid email address'
            }, {
                status: 400
            })
        }
    
       const isExisted = await UserModel.findOne({ email });

if (!isExisted) {
  return NextResponse.json<ApiResponse>(
    {
      success: false,
      message: "Invalid email or password",
    },
    { status: 401 }
  );
}

const isPasswordMatched = isExisted.comparePassword(password);

if (!isPasswordMatched) {
  return NextResponse.json<ApiResponse>(
    {
      success: false,
      message: "Invalid email or password",
    },
    { status: 401 }
  );
}

            const token = generateToken({ userId: isExisted._id.toString() })

            const response = NextResponse.json<ApiResponse>({
                success: true,
                message: 'User logged in successfully',

                data: { user:{
                    _id: isExisted._id,
                    name: isExisted.name,
                    email: isExisted.email
                } }
            }, {
                status: 200
            })

            response.cookies.set('token', token, {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60 * 24 * 7 // 1 week
             })
             
             return response
    
    } catch (err: unknown) {
        console.error("Error in login:", err);
        const errorMessage = err instanceof Error ? err.message : "Internal server error";
        return NextResponse.json<ApiResponse>({
            success: false,
            message: errorMessage,
        }, {
            status: 500
        });
    }

}