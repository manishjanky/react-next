import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function GET() {
  const response = await fetch("https://dummyjson.com/products", {
    cache: "force-cache",
    next: { tags: ["products", "dummyjson"] },
  });
  // console.log("Calling Dummy JSON API");
  const data = await response.json();
  revalidateTag("products");
  return NextResponse.json(data);
}
