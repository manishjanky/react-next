import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const dataGet = await fetch("/api/login");
  console.log("Login Result:", dataGet);
  return new Response(JSON.stringify({ success: true, result: dataGet }), {
    status: 200,
  });
}

//pages -- login, prodcuts
// api -- login, register, products