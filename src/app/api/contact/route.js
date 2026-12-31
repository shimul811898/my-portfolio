import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { db, isMongoConfigured } from "@/lib/mongodb";

const ADMIN_EMAIL = "shimul181163@gmail.com";

async function verifyAdminSession() {
  const currentHeaders = await headers();
  const session = await auth.api.getSession({
    headers: currentHeaders,
  });

  if (
    !session ||
    !session.user ||
    (session.user.role !== "admin" && session.user.email !== ADMIN_EMAIL)
  ) {
    return null;
  }
  return session;
}

/**
 * Fetches all contact messages for the Admin Dashboard (admin-only).
 */
export async function GET() {
  try {
    const session = await verifyAdminSession();
    if (!session) {
      return Response.json(
        { success: false, error: "Access Denied: Admin authorization required." },
        { status: 403 }
      );
    }

    if (!isMongoConfigured) {
      return Response.json({ success: true, messages: [] });
    }

    const docs = await db
      .collection("contacts")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const messages = docs.map((doc) => ({
      ...doc,
      _id: doc._id.toString(),
      isRead: Boolean(doc.isRead),
    }));

    return Response.json({ success: true, messages });
  } catch (error) {
    console.error("Failed to fetch contact messages:", error);
    return Response.json(
      { success: false, error: "Failed to load messages." },
      { status: 500 }
    );
  }
}

/**
 * Saves footer inquiry messages directly into MongoDB for the Admin Dashboard.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const name = body?.name?.trim();
    const email = body?.email?.trim();
    const location = body?.location?.trim() || "Not specified";
    const budget = body?.budget?.trim();
    const subject = body?.subject?.trim();
    const message = body?.message?.trim();

    if (!name || !email || !budget || !subject || !message) {
      return Response.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isMongoConfigured) {
      return Response.json(
        { success: false, error: "Database is not configured to store messages." },
        { status: 503 }
      );
    }

    const insertRes = await db.collection("contacts").insertOne({
      name,
      email,
      location,
      budget,
      subject,
      message,
      isRead: false,
      createdAt: new Date(),
    });

    return Response.json({
      success: true,
      insertedId: insertRes.insertedId.toString(),
      message: "Message sent to Admin Dashboard!",
    });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return Response.json(
      { success: false, error: "Could not send message. Please try again." },
      { status: 500 }
    );
  }
}

/**
 * Updates read/unread status of a message from the Admin Dashboard.
 */
export async function PATCH(request) {
  try {
    const session = await verifyAdminSession();
    if (!session) {
      return Response.json(
        { success: false, error: "Access Denied: Admin authorization required." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { id, isRead } = body;

    if (!id || typeof isRead !== "boolean") {
      return Response.json(
        { success: false, error: "Message ID and read state are required." },
        { status: 400 }
      );
    }

    await db
      .collection("contacts")
      .updateOne({ _id: new ObjectId(id) }, { $set: { isRead } });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Failed to update contact message:", error);
    return Response.json(
      { success: false, error: "Failed to update message." },
      { status: 500 }
    );
  }
}

/**
 * Deletes a message from the Admin Dashboard.
 */
export async function DELETE(request) {
  try {
    const session = await verifyAdminSession();
    if (!session) {
      return Response.json(
        { success: false, error: "Access Denied: Admin authorization required." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return Response.json(
        { success: false, error: "Message ID is required." },
        { status: 400 }
      );
    }

    await db.collection("contacts").deleteOne({ _id: new ObjectId(id) });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Failed to delete contact message:", error);
    return Response.json(
      { success: false, error: "Failed to delete message." },
      { status: 500 }
    );
  }
}
