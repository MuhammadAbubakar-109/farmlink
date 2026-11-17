import { connectDB } from "@/lib/db";

export async function POST(req) {
  try {
    const body = await req.json();

    const { name, price, category, image_url, location } = body;

    const db = await connectDB();

    await db.run(
      `INSERT INTO products (name, price, category, image_url, location)
       VALUES (?, ?, ?, ?, ?)`,
      [name, price, category, image_url, location]
    );

    return Response.json({
      success: true,
      message: "Product added successfully (SQLite)",
    });

  } catch (error) {
    console.log("SQLite Error:", error);

    return Response.json({
      success: false,
      error: error.message,
    });
  }
}

import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    const db = await connectDB();

    const products = await db.all("SELECT * FROM products");

    return Response.json({
      success: true,
      products,
    });

  } catch (error) {
    return Response.json({
      success: false,
      error: error.message,
    });
  }
}