import { PublicShell } from "@/components/domain/public-shell";

export default async function InscriptionEtapePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return (
    <PublicShell title={`Inscription, étape ${n}`}>
      <p>Étape de formulaire. Le routage et la validation Zod seront ajoutés ici.</p>
    </PublicShell>
  );
}
