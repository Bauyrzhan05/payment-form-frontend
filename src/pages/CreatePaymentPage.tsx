import { useState, useEffect } from 'react';
import { create } from '@/api/payments';
import { getAll as getCurrencies, Currency } from '@/api/currencies';

const CreatePaymentPage = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [form, setForm] = useState({
    walletNumber: '', accountId: '', email: '', phoneNumber: '',
    amount: '', currencyId: '', comment: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCurrencies().then((r) => setCurrencies(r.data)).catch(() => {});
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.walletNumber.trim()) e.walletNumber = 'Required';
    // if (!form.accountId.trim()) e.accountId = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.amount.trim()) e.amount = 'Required';
    else if (Number(form.amount) <= 0) e.amount = 'Must be positive';
    if (!form.currencyId) e.currencyId = 'Required';
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const currency = currencies.find((c) => c.id === Number(form.currencyId));
    if (!currency) return;

    setLoading(true);
    setSubmitError('');
    setSuccess('');
    try {
      await create({
        walletNumber: form.walletNumber,
        accountId: Number(form.accountId),
        email: form.email,
        phoneNumber: form.phoneNumber,
        amount: Number(form.amount),
        currencyDto: { id: currency.id, name: currency.name }, // name! (code емес)
        comment: form.comment,
      });
      setSuccess('Payment created successfully!');
      setForm({ walletNumber: '', accountId: '', email: '', phoneNumber: '', amount: '', currencyId: '', comment: '' });
    } catch (err: any) {
      setSubmitError(err.response?.data?.message || 'Failed to create payment');
    } finally {
      setLoading(false);
    }
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const inputClass = (field: string) =>
    `w-full px-4 py-2.5 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition ${errors[field] ? 'border-destructive' : 'border-input'}`;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-foreground mb-8">Create Payment</h1>
      <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-8 shadow-sm space-y-5">
        {submitError && <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg">{submitError}</div>}
        {/* bg-green-500/10 text-green-600 — Tailwind-та жұмыс істейді (bg-success емес!) */}
        {success && <div className="bg-green-500/10 text-green-600 text-sm px-4 py-3 rounded-lg">{success}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Wallet Number *</label>
            <input type="text" value={form.walletNumber} onChange={set('walletNumber')} className={inputClass('walletNumber')} />
            {errors.walletNumber && <p className="text-destructive text-xs mt-1">{errors.walletNumber}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Account / User ID *</label>
            <input type="number" value={form.accountId} onChange={set('accountId')} className={inputClass('accountId')} />
            {errors.accountId && <p className="text-destructive text-xs mt-1">{errors.accountId}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
            <input type="email" value={form.email} onChange={set('email')} className={inputClass('email')} />
            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
            <input type="text" value={form.phoneNumber} onChange={set('phoneNumber')} className={inputClass('phoneNumber')} />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Amount *</label>
            <input type="number" step="0.01" value={form.amount} onChange={set('amount')} className={inputClass('amount')} />
            {errors.amount && <p className="text-destructive text-xs mt-1">{errors.amount}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Currency *</label>
            <select value={form.currencyId} onChange={set('currencyId')} className={inputClass('currencyId')}>
              <option value="">Select currency</option>
              {/* CurrencyDto.name өрісін көрсетеміз */}
              {currencies.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.currencyId && <p className="text-destructive text-xs mt-1">{errors.currencyId}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Comment</label>
          <textarea value={form.comment} onChange={set('comment')} rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition resize-none" />
        </div>

        <button type="submit" disabled={loading}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition disabled:opacity-50">
          {loading ? 'Creating...' : 'Create Payment'}
        </button>
      </form>
    </div>
  );
};

export default CreatePaymentPage;
