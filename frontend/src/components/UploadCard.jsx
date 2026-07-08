import { useState } from 'react';
import { FolderSearch, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadCard({ onUpload, isLoading, loadingStep }) {
  const [projectPath, setProjectPath] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpload(projectPath);
  };

  return (
    <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-8"
          >
            <Loader2 className="w-12 h-12 text-accent-blue animate-spin mb-4" />
            <motion.p
              key={loadingStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-slate-300 font-medium"
            >
              {loadingStep}
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-slate-800/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FolderSearch className="w-8 h-8 text-accent-blue" />
              </div>
              <h3 className="text-lg font-semibold text-slate-200">Analyze a project folder</h3>
              <p className="text-slate-400 text-sm">Enter the absolute path to a project that contains package.json.</p>

              <input
                type="text"
                value={projectPath}
                onChange={(e) => setProjectPath(e.target.value)}
                placeholder="C:\\path\\to\\project"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:border-accent-blue focus:outline-none"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-accent-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-blue/80"
              >
                Analyze Project
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
