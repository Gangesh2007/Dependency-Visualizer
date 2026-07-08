import { Package, Repeat, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StatsCards({ stats, longestChainLength }) {
  const cards = [
    {
      title: 'Package Count',
      value: stats?.packageCount || 0,
      icon: <Package className="w-5 h-5 text-accent-blue" />,
      color: 'bg-accent-blue/10'
    },
    {
      title: 'Circular Deps',
      value: stats?.cycleCount || 0,
      icon: <Repeat className="w-5 h-5 text-accent-red" />,
      color: 'bg-accent-red/10'
    },
    {
      title: 'Longest Chain',
      value: longestChainLength || 0,
      icon: <Layers className="w-5 h-5 text-accent-purple" />,
      color: 'bg-accent-purple/10'
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-4 flex flex-col justify-between group hover:-translate-y-1 transition-transform"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{card.title}</span>
            <div className={`p-1.5 rounded-md ${card.color}`}>
              {card.icon}
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-100">
            {card.value}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
