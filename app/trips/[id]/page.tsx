import prisma from "@/lib/prisma";
import { editTrip } from "./../actions";

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trip = await prisma.trip.findUnique({
    where: {
      id: id,
    },
  });

  if (!trip) {
    return <p>該当する旅行が見つかりません。</p>;
  }
  return (
    <>
      <h1>旅行詳細・編集画面</h1>
      <form action={editTrip} style={{ marginBottom: "24px" }}>
        <div>
          <input
            name="title"
            placeholder="旅行名(必須)"
            defaultValue={trip.title}
            required
          />
        </div>
        <div>
          <input
            name="destination"
            placeholder="行き先"
            defaultValue={trip.destination ?? ""}
          />
        </div>
        <div>
          <input
            name="startDate"
            type="date"
            defaultValue={
              trip.startDate
                ? new Date(trip.startDate).toISOString().slice(0, 10)
                : ""
            }
          />
          <input
            name="endDate"
            type="date"
            defaultValue={
              trip.endDate
                ? new Date(trip.endDate).toISOString().slice(0, 10)
                : ""
            }
          />
        </div>
        <div>
          <textarea
            name="memo"
            placeholder="メモ"
            defaultValue={trip.memo ?? ""}
          />
        </div>
        <input type="hidden" name="id" value={trip.id} />
        <button type="submit">更新</button>
      </form>
    </>
  );
}
