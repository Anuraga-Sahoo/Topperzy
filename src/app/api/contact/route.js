import dbConnect from '@/lib/db';
import Contact from '@/models/Contact';

// Simple in-memory rate limiting map
// Key: IP Address, Value: { count: Number, resetTime: Number }
const rateLimitMap = new Map();

export async function POST(req) {
    try {
        await dbConnect();

        const body = await req.json();
        
        // Spam Check 1: Honeypot Validation
        // If the hidden '_botcheck' field has any value, instantly reject it
        if (body._botcheck) {
            return new Response(JSON.stringify({ error: 'Spam detected' }), { status: 400 });
        }

        // Spam Check 2: Rate Limiting
        // Get IP directly from headers (Vercel provides 'x-forwarded-for' or 'x-real-ip')
        const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const now = Date.now();
        const windowMs = 15 * 60 * 1000; // 15 minutes
        const maxRequests = 3;

        if (rateLimitMap.has(ip)) {
            const clientData = rateLimitMap.get(ip);
            if (now < clientData.resetTime) {
                if (clientData.count >= maxRequests) {
                    return new Response(JSON.stringify({ 
                        error: 'Too many requests. Please try again later.' 
                    }), { status: 429 });
                }
                clientData.count += 1;
            } else {
                // Time window expired, reset
                rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
            }
        } else {
            // First time seeing this IP
            rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
        }

        // Validation Check: Extract payload
        const { name, email, subject, message } = body;

        if (!name || !email || !subject || !message) {
            return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
        }

        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            return new Response(JSON.stringify({ error: 'Invalid email format' }), { status: 400 });
        }

        if (message.length > 1000) {
            return new Response(JSON.stringify({ error: 'Message cannot exceed 1000 characters' }), { status: 400 });
        }

        // Save to Database
        const contactData = await Contact.create({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            ipAddress: ip
        });

        return new Response(JSON.stringify({ 
            success: true, 
            message: 'Your message has been sent successfully.' 
        }), { status: 201 });

    } catch (error) {
        console.error("Contact form error:", error);
        return new Response(JSON.stringify({ 
            error: 'An internal server error occurred while sending your message.' 
        }), { status: 500 });
    }
}
