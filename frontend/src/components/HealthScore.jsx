import { Activity, CheckCircle, AlertTriangle } from 'lucide-react';

export default function HealthScore({ score }) {
  const isHealthy = score >= 70;
  
  return (
    <div className="glass-card p-5 relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-medium text-slate-200 flex items-center gap-2">
          <Activity className="w-5 h-5 text-accent-green" />
          Health Score
        </h3>
      </div>
      
      <div className="flex items-end gap-3 mb-2">
        <span className="text-4xl font-bold text-slate-100">{score}</span>
        <span className="text-slate-400 font-medium pb-1">/ 100</span>
      </div>
      
      <div className="flex items-center gap-2 mt-4">
        {isHealthy ? (
          <div className="flex items-center gap-2 text-accent-green bg-accent-green/10 px-3 py-1.5 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            Good Project
          </div>
        ) : (
          <div className="flex items-center gap-2 text-accent-red bg-accent-red/10 px-3 py-1.5 rounded-full text-sm font-medium">
            <AlertTriangle className="w-4 h-4" />
            Needs Attention
          </div>
        )}
        <span className="text-slate-400 text-sm ml-2">{isHealthy ? 'Low risk' : 'High risk'}</span>
      </div>
      
      {/* Decorative background element */}
      <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-2xl opacity-20 ${isHealthy ? 'bg-accent-green' : 'bg-accent-red'}`} />
    </div>
  );
}
