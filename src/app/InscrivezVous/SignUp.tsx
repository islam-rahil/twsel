'use client';

import { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '../../compoments/Navbar';
import { CreateAccount } from '../../action/signup';

const COLIS_OPTIONS = ['01-05', '05-10', '10-20', '20+'] as const;
type ColisRange = (typeof COLIS_OPTIONS)[number];

interface FormState {
  accountName: string;
  fullName: string;
  email: string;
  phone: string;
  wilaya: string;
  address: string;
  activity: string;
  colisPerDay: ColisRange | '';
  notes: string;
}

const INITIAL_FORM: FormState = {
  accountName: '',
  fullName: '',
  email: '',
  phone: '',
  wilaya: '',
  address: '',
  activity: '',
  colisPerDay: '',
  notes: '',
};

const sectionBg: React.CSSProperties = {
  backgroundImage: "url('/twsel-header-2.png')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

export default function Home() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<
    { type: 'success' | 'error'; message: string } | null
  >(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.colisPerDay) return;
    setFeedback(null);

    const fd = new FormData();
    (Object.keys(form) as (keyof FormState)[]).forEach((k) =>
      fd.append(k, form[k]),
    );

    startTransition(async () => {
      const res = await CreateAccount(fd);
      if (res.success) {
        setFeedback({
          type: 'success',
          message:
            'Votre demande a bien été envoyée. Notre équipe vous recontactera rapidement.',
        });
        setForm(INITIAL_FORM);
      } else {
        setFeedback({ type: 'error', message: res.error });
      }
    });
  };

  const inputClass =
    'w-full border border-[#142335]/15 rounded-lg px-4 py-3 bg-white text-[#142335] placeholder:text-[#142335]/40 focus:outline-none focus:ring-2 focus:ring-[#F5AA32] focus:border-transparent transition';

  return (
    <>
      <Navbar />

      <section style={sectionBg} className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#142335]/70 font-mono mb-3">
              Formulaire de création de compte client
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-[#F5AA32] mb-4">
              Inscrivez-vous maintenant !
            </h1>
            <p className="text-lg md:text-xl text-[#142335]/80 font-light">
              Remplissez soigneusement les informations
            </p>
          </motion.header>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            onSubmit={handleSubmit}
            className="bg-[#F8F7FF]/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-10 space-y-6"
          >
            <Field label="Nom du compte expéditeur sur la plateforme" required>
              <input
                type="text"
                required
                value={form.accountName}
                onChange={(e) => update('accountName', e.target.value)}
                className={inputClass}
                placeholder="Ex : MaBoutique"
              />
            </Field>

            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Nom et Prénom de l'expéditeur" required>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Adresse Email" required>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={inputClass}
                  placeholder="vous@exemple.com"
                />
              </Field>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Numéro de téléphone" required>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputClass}
                  placeholder="05 XX XX XX XX"
                />
              </Field>

              <Field label="Wilaya" required>
                <input
                  type="text"
                  required
                  value={form.wilaya}
                  onChange={(e) => update('wilaya', e.target.value)}
                  className={inputClass}
                  placeholder="Ex : Blida"
                />
              </Field>
            </div>

            <Field label="Adresse de ramassage">
              <input
                type="text"
                value={form.address}
                onChange={(e) => update('address', e.target.value)}
                className={inputClass}
                placeholder="Rue, quartier, ville"
              />
            </Field>

            <Field label="Type d'activité">
              <input
                type="text"
                value={form.activity}
                onChange={(e) => update('activity', e.target.value)}
                className={inputClass}
                placeholder="E-commerce, vente en ligne, distribution..."
              />
            </Field>

            <div>
              <label className="block text-sm font-medium text-[#142335] mb-3">
                Nombre de colis par jour{' '}
                <span className="text-[#F5AA32]">*</span>
              </label>
              <div
                role="radiogroup"
                aria-label="Nombre de colis par jour"
                className="grid grid-cols-2 md:grid-cols-4 gap-3"
              >
                {COLIS_OPTIONS.map((option) => {
                  const selected = form.colisPerDay === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => update('colisPerDay', option)}
                      className={`px-4 py-4 rounded-lg border-2 font-medium transition-all ${
                        selected
                          ? 'bg-[#F5AA32] border-[#F5AA32] text-white shadow-md scale-[1.02]'
                          : 'bg-white border-[#142335]/15 text-[#142335] hover:border-[#F5AA32]/60 hover:bg-[#F5AA32]/5'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <Field label="Informations complémentaires">
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Précisions sur votre activité ou vos besoins..."
              />
            </Field>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`rounded-lg px-4 py-3 text-sm font-medium ${
                    feedback.type === 'success'
                      ? 'bg-green-50 text-green-800 border border-green-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                  role="status"
                >
                  {feedback.message}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending || !form.colisPerDay}
                className="w-full md:w-auto px-10 py-4 bg-[#142335] hover:bg-[#1d3050] disabled:bg-[#142335]/40 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition shadow-lg"
              >
                {isPending ? 'Envoi en cours…' : 'Créer mon compte'}
              </button>
              <p className="mt-4 text-xs text-[#142335]/60">
                En soumettant ce formulaire, vous acceptez d'être contacté par
                notre équipe.
              </p>
            </div>
          </motion.form>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-[#142335] mb-2">
        {label} {required && <span className="text-[#F5AA32]">*</span>}
      </span>
      {children}
    </label>
  );
}