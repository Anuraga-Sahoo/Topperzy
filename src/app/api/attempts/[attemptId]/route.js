import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import dbConnect from '@/lib/db';
import Attempt from '@/models/Attempt';

// GET: Fetch a specific attempt by ID
export async function GET(req, { params }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { attemptId } = await params;
        
        if (!attemptId) {
            return NextResponse.json({ error: "Attempt ID is required" }, { status: 400 });
        }

        await dbConnect();

        const attempt = await Attempt.findOne({
            _id: attemptId,
            userId: session.user.id
        });

        if (!attempt) {
            return NextResponse.json({ error: "Attempt not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json(attempt, { status: 200 });
    } catch (error) {
        console.error("Failed to fetch attempt:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
