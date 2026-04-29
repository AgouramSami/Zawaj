import Link from "next/link";

export function PublicShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-10">
      <header className="mb-10 border-b border-mist pb-6">
        <Link href="/" className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Zawaj
        </Link>
        <p className="mt-2 text-ink-soft text-sm">Petites annonces, cadre salafi</p>
      </header>
      <main>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-ink">{title}</h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">{children}</div>
      </main>
      <footer className="mt-auto border-t border-mist pt-8 text-sm text-ink-soft">
        <nav className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/faq" className="text-olive hover:text-olive-dark">
            FAQ
          </Link>
          <Link href="/contact" className="text-olive hover:text-olive-dark">
            Contact
          </Link>
          <Link href="/reglement" className="text-olive hover:text-olive-dark">
            Règlement
          </Link>
          <Link href="/connexion" className="text-olive hover:text-olive-dark">
            Connexion
          </Link>
        </nav>
      </footer>
    </div>
  );
}
