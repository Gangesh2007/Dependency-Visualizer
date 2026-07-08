import { ListOrdered } from 'lucide-react';

export default function InstallOrder({ order }) {
  if (!order || order.length === 0) return null;

  return (
    <div className="glass-card p-5 flex flex-col h-full max-h-[300px]">
      <h3 className="font-medium text-slate-200 flex items-center gap-2 mb-4 shrink-0">
        <ListOrdered className="w-5 h-5 text-accent-blue" />
        Recommended Install Order
      </h3>
      
      <div className="overflow-y-auto pr-2 space-y-2 flex-grow custom-scrollbar">
        {order.map((pkg, idx) => (
          <div 
            key={pkg}
            className="flex items-center gap-3 bg-slate-800/40 hover:bg-slate-700/50 p-2.5 rounded-lg transition-colors group"
          >
            <div className="w-6 h-6 rounded bg-accent-blue/20 text-accent-blue text-xs flex items-center justify-center font-bold">
              {idx + 1}
            </div>
            <span className="text-slate-300 font-mono text-sm group-hover:text-slate-100 transition-colors">
              {pkg}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
