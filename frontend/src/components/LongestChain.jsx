import { ArrowDown, Layers } from 'lucide-react';

export default function LongestChain({ chain }) {
  if (!chain || !chain.path) return null;

  return (
    <div className="glass-card p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium text-slate-200 flex items-center gap-2">
          <Layers className="w-5 h-5 text-accent-purple" />
          Longest Chain Length
        </h3>
        <span className="bg-accent-purple/20 text-accent-purple font-bold px-2 py-1 rounded text-sm">
          {chain.length} Levels
        </span>
      </div>

      <div className="bg-background/50 rounded-lg p-4 font-mono text-sm border border-slate-700/50">
        {chain.path.map((pkg, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-slate-200 bg-slate-800 px-2 py-1 rounded">
                {pkg}
              </span>
            </div>
            {idx < chain.path.length - 1 && (
              <ArrowDown className="w-4 h-4 text-slate-500 my-1 ml-4" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
