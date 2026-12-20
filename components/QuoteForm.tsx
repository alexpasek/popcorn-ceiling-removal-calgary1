'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MILTON_NEIGHBORHOODS } from '@/data/neighborhoods';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
export default function QuoteForm() {
  const router = useRouter();
  const [ts, setTs] = useState('');
  const [emailAvailable, setEmailAvailable] = useState(false);
  useEffect(() => { fetch('/api/quote').then(response => response.json()).then(result => setEmailAvailable(result.available === true)).catch(() => setEmailAvailable(false)); }, []);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string|null>(null);
  useEffect(() => { setTs(String(Date.now())); }, []);
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitting(true); setError(null);
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    if (!emailAvailable) {
      const text = ['Milton project estimate', ...Object.entries(payload).filter(([key,value]) => value && !['ts','company'].includes(key)).map(([key,value]) => `${key}: ${value}`)].join('\n');
      const separator = /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?';
      window.location.href = `sms:${SITE.phoneHref.replace('tel:', '')}${separator}body=${encodeURIComponent(text)}`;
      setSubmitting(false);
      return;
    }
    try {
      const response = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Your request could not be sent. Please call us.');
      router.push('/thank-you');
    } catch (error: any) { setError(error.message || 'Your request could not be sent. Please call us.'); }
    finally { setSubmitting(false); }
  }
  const inputClass = 'mt-1 block w-full rounded-md border-gray-300';
  return <form onSubmit={onSubmit} className="card p-6 space-y-5">
    <p className="text-sm text-muted">{emailAvailable ? "Send your project details securely through this form." : "Fill in your details to prepare a text message. Your messaging app opens so you can review and send it. You can also call us directly."}</p>
    <div className="grid sm:grid-cols-2 gap-5">
      <label>Name<input name="name" autoComplete="name" required maxLength={100} className={inputClass} /></label>
      <label>Phone<input type="tel" name="phone" autoComplete="tel" required maxLength={40} className={inputClass} /></label>
      <label>Email (optional)<input type="email" name="email" autoComplete="email" maxLength={254} className={inputClass} /></label>
      <label>Milton neighbourhood<input name="neighborhood" list="milton-areas" maxLength={100} className={inputClass} /><datalist id="milton-areas">{MILTON_NEIGHBORHOODS.map(area => <option key={area} value={area} />)}</datalist></label>
      <label>Service<select name="service" className={inputClass}>{SERVICES.map(s => <option key={s.slug}>{s.name}</option>)}</select></label>
      <label>Approximate square feet (optional)<input name="sqft" inputMode="numeric" maxLength={30} className={inputClass} /></label>
    </div>
    <label className="block">Project details<textarea name="message" rows={5} maxLength={4000} className={inputClass} placeholder="Rooms, ceiling height, current finish and preferred timing" /></label>
    <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" /><input type="hidden" name="ts" value={ts} />
    <p className="text-sm text-muted">We use these details to respond to your enquiry. <Link href="/privacy" className="underline">Privacy information</Link>.</p>
    {error && <p role="alert" className="text-red-700">{error} <a href={SITE.phoneHref} className="underline">Call {SITE.phone}</a>.</p>}
    <button className="btn btn-primary disabled:opacity-60" disabled={submitting}>{submitting ? 'Preparing…' : emailAvailable ? 'Request my estimate' : 'Prepare text message'}</button>
  </form>;
}
