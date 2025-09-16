import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  console.log("Middleware executed for request:", request.url);
  //   if (request.url.includes("products")) {
  //     revalidateTag("products");
  //   }
  const cookieStore = await cookies();
  const accesToken = cookieStore.get("sessionToken")?.value;
  if (!accesToken) {
    console.log("Unauthorized access, redirecting to login.");
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!login|api/login|_next/static|_next/image|favicon.ico).*)",
};
