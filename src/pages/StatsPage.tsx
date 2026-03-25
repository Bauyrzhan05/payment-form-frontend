import { useState, useEffect } from 'react';
import { getStats } from '@/api/payments';

// Backend PaymentStatsDto өрістерімен толық сәйкес
interface DailyStat {
  date: string;
  count: number;
  amount: number;       // totalAmount емес, amount!
}

interface Stats {
  totalCount: number;   // totalPayments емес, totalCount!
  totalAmount: number;
  dailyStats: DailyStat[];
}

const StatsPage = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getStats()
      .then((r) => setStats(r.data))
      .catch(() => setError('Failed to load statistics'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center items-center h-64 text-muted-foreground">Loading...</div>;
  if (error) return <div className="text-center text-destructive py-20">{error}</div>;
  if (!stats) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-foreground mb-8">Statistics</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Payments</p>
          {/* totalCount — backend-тен келетін өріс аты */}
          <p className="text-3xl font-bold text-foreground">{stats.totalCount}</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
          <p className="text-3xl font-bold text-primary">{Number(stats.totalAmount)?.toFixed(2)}</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-4">Daily Breakdown</h2>
      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Payments</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {!stats.dailyStats?.length ? (
              <tr><td colSpan={3} className="text-center py-12 text-muted-foreground">No data</td></tr>
            ) : stats.dailyStats.map((d, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{d.date}</td>
                <td className="px-4 py-3 text-right">{d.count}</td>
                {/* amount өрісін қолданамыз (totalAmount емес!) */}
                <td className="px-4 py-3 text-right font-mono font-medium">{Number(d.amount)?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StatsPage;
