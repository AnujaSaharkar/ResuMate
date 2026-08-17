import { cookies } from 'next/headers'
import { verifyToken } from './jwt';


export async function getCurrentUser(): Promise<string> {
    const cookieStore = await cookies()

    const token = cookieStore.get('token')?.value

    if (!token) throw new Error("Unauthorized");

    const decoded = verifyToken(token)

    if (!decoded || !decoded.userId) throw new Error("Unauthorized");

    return decoded.userId
}