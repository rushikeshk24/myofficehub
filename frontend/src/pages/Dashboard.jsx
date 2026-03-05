import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { DashboardService } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await DashboardService.stats();
        setStats(res.data);
      } catch {
        // keep defaults
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <Navbar
        title="Overview"
        subtitle="High‑level metrics across users, products, and orders"
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Users"
          value={loading ? '—' : stats.totalUsers.toLocaleString()}
          change={8}
          hint="Active accounts this period"
        />
        <StatCard
          label="Total Products"
          value={loading ? '—' : stats.totalProducts.toLocaleString()}
          change={3}
          hint="Live SKUs in catalog"
        />
        <StatCard
          label="Total Orders"
          value={loading ? '—' : stats.totalOrders.toLocaleString()}
          change={14}
          hint="Orders across all channels"
        />
        <StatCard
          label="Revenue"
          value={
            loading
              ? '—'
              : new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                  maximumFractionDigits: 0,
                }).format(stats.revenue)
          }
          change={19}
          hint="Gross merchandise value"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 h-64">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-2">
            Live activity
          </p>
          <p className="text-sm text-slate-500">
            Plug in order timelines, revenue charts or funnel visualizations here.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 h-64">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-2">
            Channel performance
          </p>
          <p className="text-sm text-slate-500">
            Use this panel for marketplace vs direct performance, similar to Amazon Seller Central.
          </p>
        </div>
      </div>
    </>
  );
}

