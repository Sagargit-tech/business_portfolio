import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

import { api } from "../services/api";
import type { ContactPayload } from "../types/api";

const initialForm: ContactPayload = {
  name: "",
  company: "",
  email: "",
  phone: "",
  current_challenge: "",
  budget_range: "50000_100000",
  source: "website",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    try {
      await api.contact(form);
      setForm(initialForm);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const inputClass = "w-full rounded-md border border-line bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-brand";
  return (
    <form onSubmit={handleSubmit} className="glass rounded-lg p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <input className={inputClass} required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={inputClass} placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <input className={inputClass} required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className={inputClass} placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <textarea className={`${inputClass} mt-4 min-h-36 resize-y`} required minLength={20} placeholder="Current challenge" value={form.current_challenge} onChange={(e) => setForm({ ...form, current_challenge: e.target.value })} />
      <select className={`${inputClass} mt-4`} value={form.budget_range} onChange={(e) => setForm({ ...form, budget_range: e.target.value })}>
        <option value="20000_50000">₹20,000 - ₹50,000</option>
        <option value="50000_100000">₹50,000 - ₹1,00,000</option>
        <option value="100000_300000">₹1,00,000 - ₹3,00,000</option>
        <option value="300000_plus">₹3,00,000+</option>
        <option value="discuss">Need guidance</option>
      </select>
      <button disabled={status === "sending"} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-ink transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-70">
        {status === "sending" ? "Sending..." : "Request Free Audit"} <Send size={18} />
      </button>
      {status === "sent" && <p className="mt-4 text-sm text-brand">Your request was received. You will get a practical response soon.</p>}
      {status === "error" && <p className="mt-4 text-sm text-coral">Something went wrong. Please check the fields and try again.</p>}
    </form>
  );
}

