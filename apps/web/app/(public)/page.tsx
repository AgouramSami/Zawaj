import Link from "next/link";
import { PublicShell } from "@/components/domain/public-shell";

export default function HomePage() {
  return (
    <PublicShell title="Plateforme de mises en relation">
      <p>
        Espace en construction. Les parcours d&apos;inscription et l&apos;espace membre seront branchés sur le schéma
        décrit dans la documentation du projet.
      </p>
      <p>
        Aucune messagerie directe entre membres : tout passe par des intermédiaires désignés, après validation par la
        gérante.
      </p>
      <div className="flex flex-col gap-3 pt-4 sm:flex-row">
        <Link
          href="/inscription/homme"
          className="rounded-md bg-olive px-5 py-3 text-center text-cream hover:bg-olive-dark"
        >
          Inscription homme
        </Link>
        <Link
          href="/inscription/femme"
          className="rounded-md border border-ink px-5 py-3 text-center text-ink hover:bg-sand"
        >
          Inscription femme
        </Link>
      </div>
    </PublicShell>
  );
}
