"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const handleSubmit = async (formData: FormData) => {
  const username = formData.get("username");
  const password = formData.get("password");

  const response = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (response.ok) {
    const data = await response.json();
    // Handle successful login
    const cookieStore = await cookies();
    cookieStore.set("sessionToken", data?.accessToken || "", {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7, // 1 week
      sameSite: "lax",
      path: "/",
    });
    cookieStore.set("refreshToken", data?.refreshToken || "", {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7, // 1 week
      sameSite: "lax",
      path: "/",
    });
    redirect("/products");

    return {
      success: true,
      data: {
        accessToken: data?.accessToken || "",
        refreshToken: data?.refreshToken || "",
      },
    };
  } else {
    // Handle login error
    return { error: "Login failed" };
  }
};
