import { motion } from 'framer-motion';
import { PackageSearch } from 'lucide-react';
import Navbar from '../components/Navbar';
import UploadCard from '../components/UploadCard';
import StatsCards from '../components/StatsCards';
import HealthScore from '../components/HealthScore';
import CyclePanel from '../components/CyclePanel';
import InstallOrder from '../components/InstallOrder';
import LongestChain from '../components/LongestChain';
import GraphView from '../components/GraphView';
import { useDependencyData } from '../hooks/useDependencyData';

export default function Dashboard() {
  const { data, isLoading, loadingStep, uploadFile } = useDependencyData();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden p-6 gap-6">
        {/* Left Sidebar (30%) */}
        <div className="w-[380px] shrink-0 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2">
          
          <UploadCard 
            onUpload={uploadFile} 
            isLoading={isLoading} 
            loadingStep={loadingStep} 
          />

          {data && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-4 pb-4"
            >
              <StatsCards 
                stats={data.stats} 
                longestChainLength={data.longestChain?.length} 
              />
              <HealthScore score={data.stats?.healthScore || 0} />
              <CyclePanel cycles={data.cycles} />
              <LongestChain chain={data.longestChain} />
              <InstallOrder order={data.installOrder} />
            </motion.div>
          )}
        </div>

        {/* Right Section - Graph (70%) */}
        <div className="flex-1 glass-card overflow-hidden relative border border-slate-700/50">
          {data ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0"
            >
              <GraphView rawData={data} />
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="bg-slate-800/50 p-6 rounded-3xl mb-6 ring-1 ring-slate-700">
                  <PackageSearch className="w-16 h-16 text-slate-500" />
                </div>
                <h2 className="text-2xl font-bold text-slate-300 mb-2">Visualize your Dependencies</h2>
                <p className="text-slate-500 max-w-sm">
                  Upload a <code className="bg-slate-800 px-1.5 py-0.5 rounded text-accent-blue text-sm">package.json</code> file to see an interactive visualization of your project's dependency graph.
                </p>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
