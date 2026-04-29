import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/connexion");
  }
  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-mist bg-sand px-4 py-4">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <Link href="/tableau-de-bord" className="font-[family-name:var(--font-display)] text-xl text-ink">
            Zawaj
          </Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-soft">
            <Link href="/mon-profil" className="hover:text-olive-dark">
              Mon profil
            </Link>
            <Link href="/chercher" className="hover:text-olive-dark">
              Chercher
            </Link>
            <Link href="/demandes/recues" className="hover:text-olive-dark">
              Demandes
            </Link>
            <Link href="/notifications" className="hover:text-olive-dark">
              Notifications
            </Link>
            <Link href="/parametres" className="hover:text-olive-dark">
              Paramètres
            </Link>
          </nav>
          <p className="text-sm text-ink-soft">
            Membre {session.user.memberNumber} · {session.user.gender === "MALE" ? "Homme" : "Femme"}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4 py-8">{children}</div>
    </div>
  );
}
