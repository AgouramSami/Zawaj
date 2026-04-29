import { PublicShell } from "@/components/domain/public-shell";

export default async function ActivationPage({ params }: { params: Promise<{ token: string }> }) {
  await params;
  return (
    <PublicShell title="Activation du compte">
      <p>Validation du jeton signé et choix du mot de passe. Le jeton sera vérifié côté serveur.</p>
    </PublicShell>
  );
}
