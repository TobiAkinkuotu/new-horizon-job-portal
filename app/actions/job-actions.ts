"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function applyToJobAction(jobId: string) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    const application = await prisma.application.create({
      data: {
        userId: session.user.id,
        jobId: jobId,
        status: "SUBMITTED",
      },
    });

    revalidatePath("/jobs");
    revalidatePath("/my-applications");
    return { success: true, application };
  } catch (error) {
    console.error("Application error:", error);
    return { success: false, error: "Already applied or server error" };
  }
}

export async function toggleSaveJobAction(jobId: string) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const userId = session.user.id;

  try {
    const existing = await prisma.savedJob.findUnique({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });

    if (existing) {
      await prisma.savedJob.delete({
        where: {
          id: existing.id,
        },
      });
      revalidatePath("/jobs");
      revalidatePath("/saved-jobs");
      return { saved: false };
    } else {
      await prisma.savedJob.create({
        data: {
          userId,
          jobId,
        },
      });
      revalidatePath("/jobs");
      revalidatePath("/saved-jobs");
      return { saved: true };
    }
  } catch (error) {
    console.error("Save error:", error);
    return { error: "Failed to toggle saved job" };
  }
}
