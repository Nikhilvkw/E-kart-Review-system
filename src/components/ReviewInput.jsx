import React, { useState } from 'react';
import { Send, Loader2, Sparkles } from 'lucide-react';

export default function ReviewInput({ onSubmit, isAnalyzing }) {
  const [reviewText, setReviewText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    onSubmit(reviewText);
    setReviewText('');
  };

  return (
    <div className="card" style={{ position: 'sticky', top: '24px' }}>
      <div className="mb-4">
        <h2 className="font-semibold" style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '4px' }}>
          Analyze Feedback
        </h2>
        <p className="text-muted" style={{ fontSize: '0.85rem' }}>
          Paste a customer review below to extract sentiment and generate a suggested reply.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          className="input-field mb-4"
          rows={6}
          placeholder="e.g. The shipping was incredibly fast, but the item arrived with a small scratch..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          disabled={isAnalyzing}
          style={{ resize: 'vertical' }}
        />
        
        <button 
          type="submit" 
          className="btn"
          style={{ width: '100%', padding: '12px' }}
          disabled={!reviewText.trim() || isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
              Processing...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Analyze & Generate Reply
            </>
          )}
        </button>
      </form>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
