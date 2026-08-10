"use server";

import { cookies } from "next/headers";

interface LoginUserData {
  email: string;
  password: string;
}

export const loginUser = async (userData: LoginUserData) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API}/api/auth/sign-in/email`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "http://localhost:3000",
        },
        body: JSON.stringify(userData),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return data;
    }

    const cookieStore = await cookies();

    if (data.token) {
      cookieStore.set("token", data.token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
      });
    }

    if (data.user) {
      cookieStore.set("user", JSON.stringify(data.user), {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
      });
    }

    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export const getUser = async () => {
  const storedCookies = await cookies();
  console.log("Stored Cookies:", storedCookies);
  const token = storedCookies.get("token")?.value;
  console.log("Token:", token);
  const user = storedCookies.get("user")?.value;
  console.log("User:", user);

  if (!token) {
    return null;
  }
  return JSON.parse(user || "{}");
};


export const logoutUser = async () => {
  const cookieStore = await cookies();

  cookieStore.delete("token");
  cookieStore.delete("user");
};