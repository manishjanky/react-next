"use server";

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
    // Handle successful login
    return {
      data: await response.json(),
      htmlContent: "<div>Login Successful</div>",
    };
  } else {
    // Handle login error
    return { error: "Login failed" };
  }
};
