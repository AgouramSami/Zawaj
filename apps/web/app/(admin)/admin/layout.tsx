import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/connexion");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/");
  }
  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-brick/30 bg-sand px-4 py-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <span className="font-[family-name:var(--font-display)] text-xl text-ink">Administration</span>
          <nav className="flex flex-wrap gap-x-3 gap-y-2 text-sm">
            <Link href="/admin/moderation/inscriptions" className="text-olive hover:text-olive-dark">
              Inscriptions
            </Link>
            <Link href="/admin/moderation/modifications" className="text-olive hover:text-olive-dark">
              Modifications
            </Link>
            <Link href="/admin/annuaire" className="text-olive hover:text-olive-dark">
              Annuaire
            </Link>
            <Link href="/admin/messages" className="text-olive hover:text-olive-dark">
              Messages
            </Link>
            <Link href="/admin/statistiques" className="text-olive hover:text-olive-dark">
              Statistiques
            </Link>
            <Link href="/admin/faq" className="text-olive hover:text-olive-dark">
              FAQ
            </Link>
            <Link href="/admin/reglement" className="text-olive hover:text-olive-dark">
              Règlement
            </Link>
            <Link href="/" className="text-ink-soft hover:text-ink">
              Site public
            </Link>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </div>
  );
}
