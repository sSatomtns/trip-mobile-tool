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

export async function editTrip(formData: FormData) {
  const editId = formData.get("id");
  const title = formData.get("title");
  const destination = formData.get("destination");
  const startDate = formData.get("startDate");
  const endDate = formData.get("endDate");
  const memo = formData.get("memo");

  if (typeof editId !== "string" || editId.trim().length === 0) {
    throw new Error("編集対象のIDが見つかりません。");
  }

  if (typeof title !== "string" || title.trim().length === 0) {
    throw new Error("旅行名を入力してください。");
  }

  await prisma.trip.update({
    where: {
      id: editId,
    },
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
