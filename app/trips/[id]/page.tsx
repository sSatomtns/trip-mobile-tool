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
    <main className="page">
      <header className="app-header">
        <h1>旅行詳細・編集</h1>
        <span className="eyebrow">Edit Trip</span>
      </header>

      <form action={editTrip} className="trip-form">
        <div className="field">
          <label>旅行名</label>
          <input name="title" defaultValue={trip.title} required />
        </div>
        <div className="field">
          <label>行き先</label>
          <input name="destination" defaultValue={trip.destination ?? ""} />
        </div>
        <div className="field date-row">
          <div style={{ flex: 1 }}>
            <label>開始日</label>
            <input
              name="startDate"
              type="date"
              defaultValue={
                trip.startDate
                  ? new Date(trip.startDate).toISOString().slice(0, 10)
                  : ""
              }
            />
          </div>
          <div style={{ flex: 1 }}>
            <label>終了日</label>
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
        </div>
        <div className="field">
          <label>メモ</label>
          <textarea name="memo" defaultValue={trip.memo ?? ""} />
        </div>
        <input type="hidden" name="id" value={trip.id} />
        <button type="submit" className="btn btn-primary">
          更新する
        </button>
      </form>
    </main>
  );
}
