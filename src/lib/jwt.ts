import { JWTpayload } from "@/types/User.types";
import jwt from "jsonwebtoken";

export const generateToken = (payload: JWTpayload): string => {
  return jwt.sign(
    payload,
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );
};

export const verifyToken = (token: string): (JWTpayload & { iat: number; exp: number }) | null => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as JWTpayload & { iat: number; exp: number };
  } catch {
    return null;
  }
};