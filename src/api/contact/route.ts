// app/api/contact/route.ts
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, email, message } = await req.json();
  
  const { data, error } = await resend.emails.send({
    from: 'TWSEL Contact <noreply@twselexpress.com>', // domaine vérifié sur Resend
    to: 'yboudiaf@amsgroupe.com',
    replyTo: email,
    subject: `Nouveau contact — ${name}`,
    text: message,
  });
  
  if (error) return Response.json({ error }, { status: 500 });
  return Response.json({ success: true });
}