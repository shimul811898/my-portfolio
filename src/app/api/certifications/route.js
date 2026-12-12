import { db, isMongoConfigured } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { initialCertifications } from "@/data/fallbackData";

export async function GET() {
  try {
    if (isMongoConfigured) {
      const certs = await db
        .collection("certifications")
        .find({})
        .sort({ order: 1, _id: -1 })
        .toArray();

      if (certs && certs.length > 0) {
        const formattedCerts = certs.map((item) => ({
          ...item,
          _id: item._id.toString(),
        }));
        return Response.json({ success: true, certifications: formattedCerts, source: "mongodb" });
      }
    }

    // Fallback: If MongoDB is empty or credentials are not yet configured
    const formattedFallback = initialCertifications.map((item, idx) => ({
      ...item,
      _id: `fallback-cert-${idx}`,
    }));

    return Response.json({ success: true, certifications: formattedFallback, source: "fallback" });
  } catch (error) {
    console.warn("MongoDB fetch warning (serving fallback certifications):", error.message);
    const formattedFallback = initialCertifications.map((item, idx) => ({
      ...item,
      _id: `fallback-cert-${idx}`,
    }));
    return Response.json({ success: true, certifications: formattedFallback, source: "fallback" });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const result = await db.collection("certifications").insertOne({
      ...body,
      createdAt: new Date(),
    });

    return Response.json({
      success: true,
      insertedId: result.insertedId.toString(),
    });
  } catch (error) {
    console.error("Error creating certification in MongoDB:", error);
    return Response.json(
      { success: false, error: "Failed to create certification in MongoDB. Please check your MONGODB_URI in .env" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return Response.json(
        { success: false, error: "ID is required" },
        { status: 400 }
      );
    }

    await db.collection("certifications").deleteOne({ _id: new ObjectId(id) });
    return Response.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    console.error("Error deleting certification:", error);
    return Response.json(
      { success: false, error: "Failed to delete certification" },
      { status: 500 }
    );
  }
}
