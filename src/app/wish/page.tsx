import VisitorWishForm from "@/components/VisitorWishForm";

export default async function WishPage({
  searchParams,
}: {
  searchParams: Promise<{ event?: string }>;
}) {
  const params = await searchParams;
  const eventId = (params.event || process.env.NEXT_PUBLIC_DEFAULT_EVENT || "ny2027").slice(0, 32);

  // PENTING: Halaman ini sengaja TERISOLASI penuh.
  // Tidak ada tombol moderasi, tidak ada link ke /display, tidak ada pengaturan apa pun.
  // Pengunjung yang scan QR HANYA bisa menulis dan mengirim wish.
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,#172047_0%,#070b1a_60%,#040711_100%)] px-4 py-10">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,215,155,0.08),transparent_40%),radial-gradient(circle_at_15%_85%,rgba(56,189,248,0.06),transparent_40%)]" />
      <div className="relative z-10 w-full flex justify-center">
        <VisitorWishForm eventId={eventId} />
      </div>
    </main>
  );
}
