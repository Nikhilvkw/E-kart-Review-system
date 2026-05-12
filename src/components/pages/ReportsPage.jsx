import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Loader2, CheckCircle } from 'lucide-react';
import { generateSustainbilityReport } from '../../services/generativeAiService';

export default function ReportsPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setReport(null);
    const result = await generateSustainbilityReport();
    setReport(result);
    setIsGenerating(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Automated AI Reporting</h1>
        <p className="text-muted">Generate comprehensive sustainability reports compiled by the Generative AI engine.</p>
      </div>

      <div className="glass-card flex flex-col items-center justify-center p-12 text-center">
        {!isGenerating && !report && (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
            <FileText size={64} className="text-cyan-500 mx-auto mb-6 opacity-80" />
            <h2 className="text-2xl font-bold mb-4">Ready to compile weekly insights</h2>
            <p className="text-muted mb-8 max-w-md mx-auto">
              The AI will aggregate data from the Fuzzy Logic risk engine and Neural Network forecaster to generate a human-readable executive summary.
            </p>
            <button onClick={handleGenerate} className="btn py-3 px-8 text-lg">
              Generate Sustainability Report
            </button>
          </motion.div>
        )}

        {isGenerating && (
          <div className="flex flex-col items-center">
            <Loader2 size={48} className="text-cyan-500 animate-spin mb-6" />
            <h2 className="text-xl font-bold text-cyan-400 animate-pulse">Aggregating Soft Computing Metrics...</h2>
            <p className="text-muted mt-2">The LLM is constructing the narrative.</p>
          </div>
        )}

        {report && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full text-left">
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3 text-green-400">
                <CheckCircle size={28} />
                <h2 className="text-2xl font-bold text-white">Report Generated</h2>
              </div>
              <button className="btn btn-secondary" onClick={() => alert("PDF Download Simulated!")}>
                <Download size={18} /> Download PDF
              </button>
            </div>
            
            <div className="bg-black/30 p-8 rounded-xl border border-white/5 font-mono text-sm text-cyan-50 whitespace-pre-wrap leading-relaxed">
              {report}
            </div>

            <div className="mt-8 text-center">
               <button onClick={handleGenerate} className="btn btn-ghost text-cyan-400">
                 Regenerate Report
               </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
