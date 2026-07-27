import prisma from "@/lib/prisma";
import Link from "next/link";
import { createTrip, deleteTrip } from "./actions";

export default async function TripsPage() {
  const trips = await prisma.trip.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main style={{ padding: "24px" }}>
      <h1>旅行一覧</h1>

      <form action={createTrip} style={{ marginBottom: "24px" }}>
        <div>
          <input name="title" placeholder="旅行名(必須)" required />
        </div>
        <div>
          <input name="destination" placeholder="行き先" />
        </div>
        <div>
          <input name="startDate" type="date" />
          <input name="endDate" type="date" />
        </div>
        <div>
          <textarea name="memo" placeholder="メモ" />
        </div>
        <button type="submit">登録</button>
      </form>

      {trips.length === 0 ? (
        <p>まだ旅行が登録されていません。</p>
      ) : (
        <ul>
          {trips.map((trip) => (
            <li key={trip.id} style={{ marginBottom: "12px" }}>
              <Link href={`/trips/${trip.id}`}>{trip.title}</Link>
              <br />
              {trip.destination ?? "行き先未定"}
              <br />
              {trip.startDate
                ? new Date(trip.startDate).toLocaleDateString("ja-JP")
                : "開始日未定"}
              {" 〜 "}
              {trip.endDate
                ? new Date(trip.endDate).toLocaleDateString("ja-JP")
                : "終了日未定"}
              {trip.memo && (
                <>
                  <br />
                  メモ: {trip.memo}
                </>
              )}
              <br />
              <form action={deleteTrip}>
                <input type="hidden" name="id" value={trip.id} />
                <button type="submit">削除</button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
