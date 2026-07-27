import prisma from "@/lib/prisma";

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
      <strong>{trip.title}</strong>
      <br />
      <p>行先：{trip.destination ?? "未定"}</p>
      <br />
      <p>
        {trip.startDate
          ? "開始日：" + new Date(trip.startDate).toLocaleDateString("ja-JP")
          : "開始日未定"}
      </p>
      <br />
      <p>
        {trip.endDate
          ? "終了日：" + new Date(trip.endDate).toLocaleDateString("ja-JP")
          : "終了日未定"}
      </p>
      <br />
      <p>メモ：{trip.memo ?? "未記入"}</p>
    </>
  );
}
