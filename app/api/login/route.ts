import { handleSubmit } from "@/app/(auth)/login/actions";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  // console.log("Login Request:", request);
  const formData = await request.formData();
  // Here you would typically validate the user credentials
  // For demonstration, let's assume any non-empty username/password is valid
  // console.log(process.env.NEXTAUTH_SECRET, "AUTH SECRET =====================");
  const result = await handleSubmit(formData);
  const cookieStore = await cookies();

  // cookieStore.set("sessionToken", result.data?.accessToken || "", {
  //   httpOnly: true,
  //   path: "/",
  //   secure: process.env.NODE_ENV === "production",
  //   maxAge: 60 * 60 * 24 * 7, // 1 week
  //   sameSite: "lax",
  // });

  // cookieStore.set("refreshToken", result.data?.refreshToken || "", {
  //   httpOnly: true,
  //   path: "/",
  //   secure: process.env.NODE_ENV === "production",
  //   maxAge: 60 * 60 * 24 * 7, // 1 week
  //   sameSite: "lax",
  // });

  return new Response(JSON.stringify({ success: true, result }), {
    status: 200,
  });
}

export async function GET() {
  return new Response("Login API is running", { status: 200 });
}
