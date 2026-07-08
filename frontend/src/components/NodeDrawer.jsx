import { X, Box, ArrowRight, ArrowLeft, AlertCircle, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NodeDrawer({ node, isOpen, onClose, onCenterNode }) {
  if (!node) return null;

  const data = node.data;
  const isCycle = data.isCycle;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-96 bg-card border-l border-slate-700 shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Box className="w-5 h-5 text-slate-400" />
                    <h2 className="text-xl font-bold text-slate-100">{node.id}</h2>
                  </div>
                  <span className="text-sm text-slate-400">Version: {data.version || 'latest'}</span>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isCycle && (
                <div className="mb-6 p-3 bg-accent-red/10 border border-accent-red/20 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-accent-red font-medium text-sm">Part of a Cycle</h4>
                    <p className="text-accent-red/70 text-xs mt-1">This package is involved in a circular dependency chain.</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <ArrowLeft className="w-4 h-4 text-accent-green" />
                    <span className="text-xs uppercase font-medium">Required By</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-100">{data.incoming || 0}</span>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <ArrowRight className="w-4 h-4 text-accent-blue" />
                    <span className="text-xs uppercase font-medium">Dependencies</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-100">{data.outgoing || 0}</span>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-400 uppercase mb-3">Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                      <span className="text-slate-400 text-sm">Dependency Type</span>
                      <span className="text-slate-200 text-sm capitalize">{data.group}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                      <span className="text-slate-400 text-sm">Impact Score</span>
                      <span className="text-slate-200 text-sm">{data.impactScore || (data.incoming * 10 + data.outgoing * 2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => onCenterNode(node.id)}
                    className="flex-1 bg-accent-blue hover:bg-accent-blue/90 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Crosshair className="w-4 h-4" />
                    Center Node
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
