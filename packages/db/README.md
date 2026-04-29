# @zawaj/db

Schéma Prisma partagé. Commandes utiles depuis la racine du monorepo :

```bash
pnpm --filter @zawaj/db prisma migrate dev
pnpm --filter @zawaj/db prisma studio
```

Les politiques RLS Supabase sont documentées dans `prisma/rls/`. Elles complètent les contrôles applicatifs, elles ne remplacent pas Prisma Migrate pour le schéma.
