import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Route, Zap, Droplet, Play } from 'lucide-react';
import { optimizeRoutes } from '../../services/geneticOptimizer';

const mockZones = [
  { id: 'Z1', name: 'Downtown Core', riskScore: 45, coord: [20, 80] },
  { id: 'Z2', name: 'Industrial Park', riskScore: 88, coord: [80, 20] },
  { id: 'Z3', name: 'Residential West', riskScore: 12, coord: [30, 30] },
  { id: 'Z4', name: 'Agricultural Sector', riskScore: 65, coord: [70, 70] },
  { id: 'Z5', name: 'River Inlet', riskScore: 92, coord: [50, 50] },
];

export default function OptimizationPage() {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [result, setResult] = useState(null);

  const runGA = () => {
    setIsOptimizing(true);
    setResult(null);
    
    // Simulate GA processing time
    setTimeout(() => {
      const optimized = optimizeRoutes(mockZones);
      setResult(optimized);
      setIsOptimizing(false);
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Resource Route Optimization</h1>
        <p className="text-muted">Utilizing Genetic Algorithms to solve the constrained TSP for maintenance crews.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card min-h-[400px] flex flex-col relative">
          <h3 className="text-lg font-semibold mb-4">Route Visualization (Coordinates)</h3>
          <div className="flex-1 bg-black/20 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center p-8">
            {isOptimizing ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-cyan-400 font-mono animate-pulse">Evolving Generation 342/500...</p>
              </div>
            ) : result ? (
              <div className="w-full h-full relative">
                 {/* Simulated map nodes */}
                 {result.optimizedRoute.map((zone, idx) => (
                   <motion.div 
                    key={zone.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.2 }}
                    className={`absolute w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-lg
                      ${zone.riskScore > 80 ? 'bg-red-500' : zone.riskScore > 40 ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ left: `${zone.coord[0]}%`, top: `${zone.coord[1]}%`, transform: 'translate(-50%, -50%)' }}
                   >
                     {idx + 1}
                   </motion.div>
                 ))}
                 <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                   <p className="text-sm font-semibold mb-2">Optimized Path Sequence:</p>
                   <p className="text-cyan-300 font-mono text-sm">{result.optimizedRoute.map(z => z.id).join(' ➔ ')}</p>
                 </div>
              </div>
            ) : (
              <div className="text-muted text-center">
                <Route size={48} className="mx-auto mb-4 opacity-50" />
                <p>Run the Genetic Algorithm to generate optimal inspection routes based on real-time Fuzzy Risk Scores.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card">
            <h3 className="text-lg font-semibold mb-4">Evolution Control</h3>
            <button 
              onClick={runGA} 
              disabled={isOptimizing}
              className="w-full btn py-3 text-lg font-bold"
            >
              {isOptimizing ? 'Computing...' : (
                <><Play fill="currentColor" size={20} /> Run Genetic Algorithm</>
              )}
            </button>
          </div>

          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
              <h3 className="text-lg font-semibold mb-4 text-cyan-400">Optimization Results</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="text-muted flex items-center gap-2"><Route size={16}/> Distance Reduced</span>
                  <span className="font-bold text-green-400">-{result.metrics.efficiencyGainPercent}%</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="text-muted flex items-center gap-2"><Droplet size={16}/> Fuel Saved</span>
                  <span className="font-bold">{result.metrics.fuelSavedLiters} L</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-muted flex items-center gap-2"><Zap size={16}/> Generations</span>
                  <span className="font-mono">{result.metrics.generationsComputed}</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
