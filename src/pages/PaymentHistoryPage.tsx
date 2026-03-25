import { useState, useEffect, useMemo } from 'react';
import { getAll } from '@/api/payments';

interface Payment {
  id: number;
  createAt: string;       // Backend Payment entity: createAt (createdDate емес!)
  accountId: number;
  email: string;
  amount: number;
  currencyDto?: { id: number; name: string }; // CurrencyDto: name (code емес!)
  status: string;
  comment: string;
}

const PAGE_SIZE = 10;

const PaymentHistoryPage = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(0);

  useEffect(() => {
    getAll()
      .then((r) => setPayments(r.data))
      .catch(() => setError('Failed to load payments'))
      .finally(() => setLoading(false));
  }, []);

  const sorted = useMemo(() => {
    return [...payments].sort((a, b) => {
      // createAt өрісін қолданамыз
      const diff = new Date(a.createAt).getTime() - new Date(b.createAt).getTime();
      return sortAsc ? diff : -diff;
    });
  }, [payments, sortAsc]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const pageData = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const formatDate = (d: string) => {
    if (!d) return '—';
    const dt = new Date(d);
    return dt.toISOString().slice(0, 16).replace('T', ' ');
  };

  const statusBadge = (status: string) => {
    const s = status?.toLowerCase();
    // Tailwind-та bg-success жоқ, bg-green-500 қолданамыз
    const cls = s === 'created'
      ? 'bg-green-500/15 text-green-600'
      : s === 'rejected'
      ? 'bg-red-500/15 text-red-600'
      : 'bg-gray-100 text-gray-500';
    return <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}>{status}</span>;
  };

  if (loading) return <div className="flex justify-center items-center h-64 text-muted-foreground">Loading...</div>;
  if (error) return <div className="text-center text-destructive py-20">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">Payment History</h1>
        <button onClick={() => { setSortAsc(!sortAsc); setPage(0); }}
          className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition">
          Sort by date: {sortAsc ? '↑ Oldest' : '↓ Newest'}
        </button>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Account ID</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Email</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">Amount</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Currency</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Comment</th>
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-muted-foreground">No payments found</td></tr>
              ) : pageData.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs">{formatDate(p.createAt)}</td>
                  <td className="px-4 py-3">{p.accountId}</td>
                  <td className="px-4 py-3">{p.email}</td>
                  <td className="px-4 py-3 text-right font-mono font-medium">{Number(p.amount)?.toFixed(2)}</td>
                  <td className="px-4 py-3">{p.currencyDto?.name || '—'}</td>
                  <td className="px-4 py-3">{statusBadge(p.status)}</td>
                  <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">{p.comment || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-6">
          <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}
            className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition disabled:opacity-40">
            Previous
          </button>
          <span className="text-sm text-muted-foreground">Page {page + 1} of {totalPages}</span>
          <button onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}
            className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition disabled:opacity-40">
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentHistoryPage;
