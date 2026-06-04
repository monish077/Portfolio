import { NextRequest, NextResponse } from "next/server";

// Simple persistent storage in memory for preview (cleared on server restart)
interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  timestamp: string;
}

const dbInquiries: ContactSubmission[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, service, message } = body;

    // Simple server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields (Name, Email, Message)." },
        { status: 400 }
      );
    }

    // Capture the submission
    const newSubmission: ContactSubmission = {
      id: Math.random().toString(36).substring(2, 9),
      name: String(name),
      email: String(email),
      phone: String(phone || ""),
      service: String(service || "General Inquiry"),
      message: String(message),
      timestamp: new Date().toISOString(),
    };

    dbInquiries.push(newSubmission);
    console.log("[Portfolio Contact Server] New submission registered:", newSubmission);

    return NextResponse.json(
      {
        success: true,
        message: `Thank you, ${name}! Your request regarding "${service}" has been received. Monish will contact you shortly.`,
        data: { id: newSubmission.id }
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[Portfolio Contact Server] Error processing message:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return recent submission stats (helps display dynamic metrics or logs if requested)
  return NextResponse.json({
    success: true,
    totalInquiries: dbInquiries.length,
    recentServices: Array.from(new Set(dbInquiries.map((q) => q.service))),
  });
}
