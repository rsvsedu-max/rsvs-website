import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return createClient(url, key);
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const full_name = String(formData.get("full_name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!full_name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();
    const documentUrls: string[] = [];
    const files = formData.getAll("documents") as File[];

    for (const file of files) {
      if (!(file instanceof File) || file.size === 0) continue;

      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File ${file.name} exceeds 5MB limit.` },
          { status: 400 }
        );
      }

      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `File ${file.name} must be PDF or image.` },
          { status: 400 }
        );
      }

      const ext = file.name.split(".").pop() ?? "bin";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const buffer = Buffer.from(await file.arrayBuffer());
      const { error: uploadError } = await supabase.storage
        .from("registrations")
        .upload(path, buffer, { contentType: file.type, upsert: false });

      if (uploadError) {
        console.error(uploadError);
        return NextResponse.json(
          { error: "Failed to upload documents. Ensure the registrations bucket exists." },
          { status: 500 }
        );
      }

      const { data: urlData } = supabase.storage.from("registrations").getPublicUrl(path);
      documentUrls.push(urlData.publicUrl);
    }

    const { error: insertError } = await supabase.from("registrations").insert({
      full_name,
      email,
      phone,
      date_of_birth: formData.get("date_of_birth") || null,
      address: formData.get("address") || null,
      course_slug: formData.get("course_slug") || null,
      qualification: formData.get("qualification") || null,
      message: formData.get("message") || null,
      document_urls: documentUrls,
    });

    if (insertError) {
      console.error(insertError);
      return NextResponse.json(
        { error: "Failed to save registration. Check database setup." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
