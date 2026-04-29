export async function POST() {
  return Response.json({ ok: true, message: "Webhook email à brancher (Resend)." }, { status: 501 });
}
