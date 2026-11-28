import { Package, ShoppingCart, DollarSign, Users } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Overview of your stores performance.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$0.00"
          icon={DollarSign}
          trend="+0%"
        />
        <StatCard
          title="Total Orders"
          value="0"
          icon={ShoppingCart}
          trend="+0%"
        />
        <StatCard
          title="Active Products"
          value="0"
          icon={Package}
          trend="0 new"
        />
        <StatCard
          title="Total Users"
          value="0"
          icon={Users}
          trend="+0 this week"
        />
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  trend: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </h3>
        <div className="rounded-md bg-teal-50 p-2 dark:bg-teal-950/30">
          <Icon className="h-4 w-4 text-teal-600 dark:text-teal-400" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900 dark:text-white">
          {value}
        </span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-500">
          {trend}
        </span>
      </div>
    </div>
  );
}
