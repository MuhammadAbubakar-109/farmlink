import { connectDB } from "@/lib/db";

// GET ALL PRODUCTS
export async function GET() {
  const db = connectDB();

  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM PRODUCTS", [], (err, rows) => {
      db.close();

      if (err) {
        reject(Response.json({ success: false, error: err.message }));
      } else {
        resolve(Response.json({ success: true, data: rows }));
      }
    });
  });
}

// ADD PRODUCT
export async function POST(req) {
  const db = connectDB();

  try {
    const body = await req.json();
    const { name, price, category, image_url, location } = body;

    await new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO PRODUCTS (name, price, category, image_url, location)
         VALUES (?, ?, ?, ?, ?)`,
        [name, price, category, image_url, location],
        function (err) {
          if (err) reject(err);
          else resolve(this);
        }
      );
    });

    return Response.json({ success: true });

  } catch (error) {
    return Response.json({ success: false, error: error.message });

  } finally {
    db.close();
  }
}