// claudeにより作成
"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";

export async function createTrip(formData: FormData) {
  const title = formData.get("title");
  const destination = formData.get("destination");
  const startDate = formData.get("startDate");
  const endDate = formData.get("endDate");
  const memo = formData.get("memo");

  if (typeof title !== "string" || title.trim().length === 0) {
    throw new Error("旅行名を入力してください。");
  }

  await prisma.trip.create({
    data: {
      title: title.trim(),
      destination:
        typeof destination === "string" && destination.trim()
          ? destination.trim()
          : null,
      startDate:
        typeof startDate === "string" && startDate ? new Date(startDate) : null,
      endDate:
        typeof endDate === "string" && endDate ? new Date(endDate) : null,
      memo: typeof memo === "string" && memo.trim() ? memo.trim() : null,
    },
  });

  revalidatePath("/trips");
}

// 自力で作成
export async function deleteTrip(formData: FormData) {
  const deleteId = formData.get("id");

  if (typeof deleteId !== "string" || deleteId.trim().length === 0) {
    throw new Error("削除対象のIDが見つかりません。");
  }

  await prisma.trip.delete({
    where: {
      id: deleteId,
    },
  });

  revalidatePath("/trips");
}
