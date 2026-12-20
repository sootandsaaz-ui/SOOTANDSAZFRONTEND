import LostPage from "@/components/shop/LostPage";

/** Safety net outside the shop layout (unknown addresses normally use app/(shop)/not-found.tsx). */
export default function NotFound() {
  return (
    <main className="main">
      <LostPage />
    </main>
  );
}
