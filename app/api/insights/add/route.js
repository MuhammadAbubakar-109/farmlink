import { connectDB } from "@/lib/db";

export async function GET() {
  const db = connectDB();

  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM INSIGHTS", [], (err, rows) => {
      db.close();

      if (err) {
        reject(Response.json({ success: false, error: err.message }));
      } else {
        resolve(Response.json({ success: true, data: rows }));
      }
    });
  });
}