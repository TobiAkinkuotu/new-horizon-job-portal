"use server";

import { signIn, signOut } from "@/auth";
import { revalidatePath } from "next/cache";

export async function googleSignIn() {
  await signIn("google", { redirectTo: "/" });
}

export async function signOutAction() {
  await signOut({ redirectTo: `/login?logout=success&t=${Date.now()}` });
}
