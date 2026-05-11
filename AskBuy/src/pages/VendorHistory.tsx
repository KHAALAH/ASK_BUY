import { useParams, useNavigate } from 'react-router-dom';

const historyData: Record<string, { icon: string; color: string; gradient: string; items: { id: string; label: string; detail: string; value: string; date: string; status: 'success' | 'pending' | 'info' }[] }> = {
  products: {
    icon: 'inventory',
    color: 'text-blue-700',
    gradient: 'from-blue-600/10 to-purple-600/10',
    items: [
      { id: '1', label: 'Nike Air Max 270', detail: 'Added to inventory', value: '$150.00', date: 'May 7, 2026', status: 'success' },
      { id: '2', label: 'MacBook Pro M3', detail: 'Stock updated', value: '$1,999.00', date: 'May 6, 2026', status: 'info' },
      { id: '3', label: 'Sony WH-1000XM5', detail: 'Added to inventory', value: '$349.00', date: 'May 5, 2026', status: 'success' },
      { id: '4', label: 'iPhone 15 Pro', detail: 'Price change', value: '$999.00', date: 'May 4, 2026', status: 'pending' },
    ],
  },
  sales: {
    icon: 'shopping_bag',
    color: 'text-pink-700',
    gradient: 'from-fuchsia-600/10 to-rose-600/10',
    items: [
      { id: '1', label: 'Order #4531', detail: 'Nike Air Max 270', value: '$150.00', date: 'May 7, 2026', status: 'success' },
      { id: '2', label: 'Order #4530', detail: 'MacBook Pro M3', value: '$1,999.00', date: 'May 6, 2026', status: 'success' },
      { id: '3', label: 'Order #4529', detail: 'Sony WH-1000XM5', value: '$349.00', date: 'May 6, 2026', status: 'pending' },
      { id: '4', label: 'Order #4528', detail: 'iPhone 15 Pro', value: '$999.00', date: 'May 5, 2026', status: 'success' },
    ],
  },
  revenue: {
    icon: 'payments',
    color: 'text-emerald-700',
    gradient: 'from-emerald-600/10 to-cyan-600/10',
    items: [
      { id: '1', label: 'Payout', detail: 'Weekly transfer to bank', value: '+$3,250.00', date: 'May 7, 2026', status: 'success' },
      { id: '2', label: 'Payout', detail: 'Weekly transfer to bank', value: '+$4,100.00', date: 'Apr 30, 2026', status: 'success' },
      { id: '3', label: 'Refund', detail: 'Order #4510 refunded', value: '-$150.00', date: 'Apr 28, 2026', status: 'pending' },
      { id: '4', label: 'Payout', detail: 'Weekly transfer to bank', value: '+$5,900.00', date: 'Apr 23, 2026', status: 'success' },
    ],
  },
  customers: {
    icon: 'groups',
    color: 'text-amber-700',
    gradient: 'from-amber-600/10 to-yellow-600/10',
    items: [
      { id: '1', label: 'Alex Johnson', detail: 'New customer · 3 orders', value: '$520.00 LTV', date: 'May 7, 2026', status: 'success' },
      { id: '2', label: 'Sarah Williams', detail: 'Returning customer · 7 orders', value: '$2,100.00 LTV', date: 'May 6, 2026', status: 'success' },
      { id: '3', label: 'Michael Lee', detail: 'Pending first order', value: '-', date: 'May 5, 2026', status: 'pending' },
      { id: '4', label: 'Emily Davis', detail: 'New customer · 1 order', value: '$999.00 LTV', date: 'May 4, 2026', status: 'info' },
    ],
  },
};

const statusConfig = {
  success: { label: 'Completed', bg: 'bg-emerald-100 text-emerald-700' },
  pending: { label: 'Pending', bg: 'bg-amber-100 text-amber-700' },
  info: { label: 'Updated', bg: 'bg-blue-100 text-blue-700' },
};

const titleMap: Record<string, string> = {
  products: 'Product History',
  sales: 'Sales History',
  revenue: 'Revenue History',
  customers: 'Customer History',
};

export function VendorHistory() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const key = type ?? 'products';
  const data = historyData[key] ?? historyData.products;
  const title = titleMap[key] ?? 'History';

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60 px-6 py-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/vendor/dashboard')}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <span className="material-symbols-outlined text-slate-600 text-xl">arrow_back</span>
        </button>
        <h1 className="font-bold text-lg tracking-tight">{title}</h1>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-4">

        {/* HEADER BANNER */}
        <div className={`p-6 rounded-[2rem] backdrop-blur-2xl border border-white/60 bg-gradient-to-br ${data.gradient} flex items-center gap-4 shadow-sm mb-8`}>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-white/60 ${data.color} shadow-sm`}>
            <span className="material-symbols-outlined text-2xl">{data.icon}</span>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-0.5">Overview</p>
            <p className="text-2xl font-black tracking-tighter text-slate-900">{title}</p>
          </div>
        </div>

        {/* HISTORY ITEMS */}
        <div className="space-y-3">
          {data.items.map((item) => {
            const status = statusConfig[item.status];
            return (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-slate-400 text-lg">{data.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{item.label}</p>
                  <p className="text-xs text-slate-400 truncate">{item.detail} · {item.date}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <p className="font-bold text-sm text-slate-800">{item.value}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${status.bg}`}>{status.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
