export async function POST() {
  return Response.json({ ok: true, message: "Tâches planifiées à sécuriser (secret Vercel Cron)." }, { status: 501 });
}
