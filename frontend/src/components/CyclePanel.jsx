import { AlertTriangle, CheckCircle, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CyclePanel({ cycles }) {
  const hasCycles = cycles && cycles.length > 0;

  return (
    <div className={`glass-card p-5 border-l-4 ${hasCycles ? 'border-l-accent-red bg-accent-red/5' : 'border-l-accent-green bg-accent-green/5'}`}>
      <div className="flex items-center gap-3 mb-4">
        {hasCycles ? (
          <AlertTriangle className="w-6 h-6 text-accent-red" />
        ) : (
          <CheckCircle className="w-6 h-6 text-accent-green" />
        )}
        <h3 className={`font-semibold ${hasCycles ? 'text-accent-red' : 'text-accent-green'}`}>
          {hasCycles ? 'Circular Dependencies Found' : 'No Circular Dependencies'}
        </h3>
      </div>

      {hasCycles && (
        <div className="space-y-4">
          {cycles.map((cycle, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-background/50 rounded-lg p-4 font-mono text-sm border border-accent-red/20"
            >
              {cycle.map((pkg, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-slate-200 bg-slate-800 px-2 py-1 rounded inline-block w-fit">
                    {pkg}
                  </span>
                  {idx < cycle.length - 1 && (
                    <ArrowDown className="w-4 h-4 text-accent-red my-1 ml-4" />
                  )}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
