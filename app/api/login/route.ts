import { handleSubmit } from "@/app/(auth)/login/actions";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  // console.log("Login Request:", request);
  const formData = await request.formData();
  // Here you would typically validate the user credentials
  // For demonstration, let's assume any non-empty username/password is valid
  console.log(process.env.NEXTAUTH_SECRET, "AUTH SECRET =====================");
  const result = await handleSubmit(formData);

  return new Response(JSON.stringify({ success: false, result }), {
    status: 200,
  });
}

export async function GET() {
  return new Response("Login API is running", { status: 200 });
}
