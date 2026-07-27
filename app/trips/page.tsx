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
    <main className="page">
      <header className="app-header">
        <h1>旅行一覧</h1>
        <span className="eyebrow">Trip Log</span>
      </header>

      <form action={createTrip} className="trip-form">
        <div className="field">
          <label>旅行名</label>
          <input name="title" placeholder="例: 京都旅行" required />
        </div>
        <div className="field">
          <label>行き先</label>
          <input name="destination" placeholder="京都府" />
        </div>
        <div className="field date-row">
          <div style={{ flex: 1 }}>
            <label>開始日</label>
            <input name="startDate" type="date" />
          </div>
          <div style={{ flex: 1 }}>
            <label>終了日</label>
            <input name="endDate" type="date" />
          </div>
        </div>
        <div className="field">
          <label>メモ</label>
          <textarea name="memo" placeholder="持ち物や予定など" />
        </div>
        <button type="submit" className="btn btn-primary">
          登録する
        </button>
      </form>

      {trips.length === 0 ? (
        <p className="empty-state">まだ旅行が登録されていません。</p>
      ) : (
        <ul className="trip-list">
          {trips.map((trip) => (
            <li key={trip.id} className="ticket">
              <div className="ticket__main">
                <Link href={`/trips/${trip.id}`} className="ticket__title">
                  {trip.title}
                </Link>
                <p className="ticket__destination">
                  {trip.destination ?? "行き先未定"}
                </p>
                {trip.memo && <p className="ticket__memo">{trip.memo}</p>}
              </div>
              <div className="ticket__stub">
                <div>
                  <div className="label">DEPART</div>
                  <div className="value">
                    {trip.startDate
                      ? new Date(trip.startDate).toLocaleDateString("ja-JP")
                      : "未定"}
                  </div>
                  <div className="label">RETURN</div>
                  <div className="value">
                    {trip.endDate
                      ? new Date(trip.endDate).toLocaleDateString("ja-JP")
                      : "未定"}
                  </div>
                </div>
                <form action={deleteTrip} className="ticket__delete-form">
                  <input type="hidden" name="id" value={trip.id} />
                  <button type="submit" className="btn btn-danger">
                    削除
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
