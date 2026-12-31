import { db, isMongoConfigured } from "@/lib/mongodb";

/**
 * Handles contact form submissions from the footer inquiry card.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const name = body?.name?.trim();
    const email = body?.email?.trim();
    const location = body?.location?.trim() || "";
    const budget = body?.budget?.trim();
    const subject = body?.subject?.trim();
    const message = body?.message?.trim();

    if (!name || !email || !budget || !subject || !message) {
      return Response.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (isMongoConfigured) {
      await db.collection("contacts").insertOne({
        name,
        email,
        location,
        budget,
        subject,
        message,
        createdAt: new Date(),
      });
    }

    return Response.json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error("Contact form submission error:", error);
    return Response.json(
      { success: false, error: "Could not send message. Please try again." },
      { status: 500 }
    );
  }
}
