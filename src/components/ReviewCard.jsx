import React from 'react';
import { User, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';
import AiReplyEditor from './AiReplyEditor';

export default function ReviewCard({ review }) {
  const { text, analysis, aiReply, timestamp } = review;

  const getSentimentConfig = (sentiment) => {
    switch (sentiment) {
      case 'Negative': return { icon: <ThumbsDown size={12} />, class: 'badge-negative' };
      case 'Positive': 
      default: return { icon: <ThumbsUp size={12} />, class: 'badge-positive' };
    }
  };

  const sentimentConfig = analysis ? getSentimentConfig(analysis.sentiment) : null;

  return (
    <div className="card">
      <div className="flex-center-between mb-4">
        <div className="flex-center-gap">
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            backgroundColor: '#e5e7eb', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#6b7280'
          }}>
            <User size={16} />
          </div>
          <div>
            <div className="font-semibold" style={{ fontSize: '0.9rem' }}>Customer Review</div>
            <div className="text-muted" style={{ fontSize: '0.75rem' }}>
              {new Date(timestamp).toLocaleString()}
            </div>
          </div>
        </div>
        
        {sentimentConfig && (
          <span className={`badge ${sentimentConfig.class} flex-center-gap`}>
            {sentimentConfig.icon} {analysis.sentiment}
          </span>
        )}
      </div>

      <div style={{ 
        padding: '16px', 
        backgroundColor: '#f9fafb', 
        borderRadius: 'var(--radius-md)', 
        border: '1px solid var(--border-color)',
        marginBottom: '16px'
      }}>
        <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: '#374151' }}>
          "{text}"
        </p>
      </div>

      {analysis && analysis.keywords && analysis.keywords.length > 0 && (
        <div className="flex-center-gap mb-4" style={{ flexWrap: 'wrap' }}>
          <span className="text-muted" style={{ fontSize: '0.8rem', fontWeight: '500' }}>Extracted Topics:</span>
          {analysis.keywords.map((kw, i) => {
            let badgeClass = 'badge-outline';
            if (kw.type === 'positive') badgeClass = 'badge-positive';
            if (kw.type === 'negative') badgeClass = 'badge-negative';
            
            return (
              <span key={i} className={`badge ${badgeClass}`}>
                {kw.word}
              </span>
            );
          })}
        </div>
      )}

      {aiReply && <AiReplyEditor initialReply={aiReply} />}
    </div>
  );
}
