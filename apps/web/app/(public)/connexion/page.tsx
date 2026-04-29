import { PublicShell } from "@/components/domain/public-shell";

export default function ConnexionPage() {
  return (
    <PublicShell title="Connexion">
      <p>Formulaire identifiant (numéro de membre ou email) et mot de passe. Branché sur Auth.js et Argon2id.</p>
    </PublicShell>
  );
}
