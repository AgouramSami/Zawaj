export default async function ProfilPublicPage({ params }: { params: Promise<{ memberNumber: string }> }) {
  const { memberNumber } = await params;
  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-2xl text-ink">Profil {memberNumber}</h1>
      <p className="mt-4 text-ink-soft">Fiche détaillée, DTO sans email ni téléphone du membre. Filigrane visiteur à ajouter.</p>
    </>
  );
}
