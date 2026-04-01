import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Bookmark from "@/models/Bookmark";
import User from "@/models/User";

// GET all bookmarks for the user
export async function GET(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const url = new URL(req.url);
        const type = url.searchParams.get('type'); // 'bookmark' or 'mistake'

        await dbConnect();
        
        const user = await User.findOne({ email: session.user.email });
        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        const query = { userId: user._id };
        if (type) query.type = type;

        const bookmarks = await Bookmark.find(query).sort({ createdAt: -1 });
        return NextResponse.json(bookmarks);
    } catch (error) {
        console.error("Fetch Bookmarks Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// POST: Toggle a single bookmark
export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { testId, testType, questionId, type, questionData } = await req.json();

        if (!testId || !testType || !questionId || !type || !questionData) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        await dbConnect();
        const user = await User.findOne({ email: session.user.email });
        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        // Check if it already exists
        const existing = await Bookmark.findOne({ 
            userId: user._id, 
            questionId, 
            testId 
        });

        if (existing) {
            // Un-bookmark it
            await Bookmark.findByIdAndDelete(existing._id);
            return NextResponse.json({ message: "Bookmark removed", action: 'removed' });
        } else {
            // Create new
            const newBookmark = await Bookmark.create({
                userId: user._id,
                testId,
                testType,
                questionId,
                type,
                questionData
            });
            return NextResponse.json({ message: "Bookmark added", action: 'added', data: newBookmark }, { status: 201 });
        }
    } catch (error) {
        console.error("Toggle Bookmark Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
