"use server";

import nodemailer from "nodemailer";
import { checkRate } from "../lib/ratelimit";
import { headers } from "next/headers";

const BASE_RECIPIENT = "inscription@twselexpress.com";

export type ActionResult =
  | { success: true }
  | { success: false; error: string; status?: number };

export async function CreateAccount(formData: FormData): Promise<ActionResult> {
  try {
    const headersList = await headers();

    // IP (compatible prod, proxy, vercel, nginx)
    const forwarded = headersList.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    // User-Agent
    const ua = headersList.get("user-agent") || "";
    if (!ua || ua.length < 10) {
      return {
        success: false,
        error: "Forbidden: invalid User-Agent",
        status: 403,
      };
    }

    // Rate limit
    const rate = await checkRate(ip);
    if (rate.blocked) {
      return {
        success: false,
        error: "Trop de requêtes. Veuillez réessayer plus tard.",
        status: 429,
      };
    }

    // 1. Extraction
    const accountName = (formData.get("accountName") as string)?.trim();
    const fullName = (formData.get("fullName") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const phone = (formData.get("phone") as string)?.trim();
    const wilaya = (formData.get("wilaya") as string)?.trim();
    const address = (formData.get("address") as string)?.trim();
    const activity = (formData.get("activity") as string)?.trim();
    const colisPerDay = (formData.get("colisPerDay") as string)?.trim();
    const notes = (formData.get("notes") as string)?.trim();

    // 2. Validation
    if (!accountName || !fullName || !email || !phone || !wilaya || !colisPerDay) {
      return { success: false, error: "Champs obligatoires manquants." };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, error: "Adresse email invalide." };
    }

    // Anti-spam basique : tailles raisonnables
    if (
      accountName.length > 120 ||
      fullName.length > 120 ||
      email.length > 200 ||
      phone.length > 30 ||
      wilaya.length > 80 ||
      address.length > 300 ||
      activity.length > 200 ||
      notes.length > 2000
    ) {
      return { success: false, error: "Données trop longues." };
    }

    // 3. Nodemailer
    const transporter = nodemailer.createTransport(
      process.env.NODE_ENV === "development"
        ? { host: "localhost", port: 1025, secure: false }
        : {
            service: "gmail",
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS,
            },
          }
    );

    const recipients = [BASE_RECIPIENT];

    // 4. Échappement HTML
    const esc = (s: string) =>
      s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const row = (label: string, value: string) =>
      value
        ? `<tr>
             <td style="padding:10px 12px; background:#F8F7FF; font-weight:600; color:#142335; width:40%; border-bottom:1px solid #e5e5ef;">${label}</td>
             <td style="padding:10px 12px; color:#142335; border-bottom:1px solid #e5e5ef;">${esc(value)}</td>
           </tr>`
        : "";

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; max-width:640px; margin:0 auto; background:#ffffff;">
        <div style="background:#142335; padding:24px 28px;">
          <h2 style="margin:0; color:#F5AA32; font-size:22px;">Nouvelle inscription TWSEL</h2>
          <p style="margin:6px 0 0; color:#ffffffaa; font-size:13px;">Formulaire de création de compte client</p>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%; border-collapse:collapse; font-size:14px;">
            ${row("Compte expéditeur", accountName)}
            ${row("Nom et Prénom", fullName)}
            ${row("Email", email)}
            ${row("Téléphone", phone)}
            ${row("Wilaya", wilaya)}
            ${row("Adresse de ramassage", address)}
            ${row("Type d'activité", activity)}
            ${row("Colis / jour", colisPerDay)}
            ${row("Notes", notes.replace(/\n/g, "<br>"))}
          </table>
        </div>
        <div style="background:#F8F7FF; padding:14px 28px; text-align:center; color:#142335aa; font-size:12px;">
          IP : ${esc(ip)} · TWSEL Express Logistics
        </div>
      </div>
    `;

    const text = [
      "Nouvelle inscription TWSEL",
      "",
      `Compte expéditeur : ${accountName}`,
      `Nom et Prénom : ${fullName}`,
      `Email : ${email}`,
      `Téléphone : ${phone}`,
      `Wilaya : ${wilaya}`,
      address && `Adresse : ${address}`,
      activity && `Activité : ${activity}`,
      `Colis / jour : ${colisPerDay}`,
      notes && `\nNotes :\n${notes}`,
    ]
      .filter(Boolean)
      .join("\n");

    // 5. Envoi
    await transporter.sendMail({
      from: `"TWSEL Inscription" <${process.env.EMAIL_USER}>`,
      replyTo: email,
      to: recipients.join(", "),
      subject: `[Inscription TWSEL] ${fullName} — ${accountName}`,
      text,
      html,
    });

    return { success: true };
  } catch (error) {
    console.error("Erreur Action CreateAccount:", error);
    return {
      success: false,
      error: "Une erreur est survenue lors de l'envoi.",
    };
  }
}