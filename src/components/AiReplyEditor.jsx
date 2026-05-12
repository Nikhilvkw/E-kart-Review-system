import React, { useState, useEffect } from 'react';
import { Copy, Check, CornerDownRight } from 'lucide-react';

export default function AiReplyEditor({ initialReply }) {
  const [reply, setReply] = useState(initialReply);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setReply(initialReply);
  }, [initialReply]);

  const handleCopy = () => {
    navigator.clipboard.writeText(reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
      <div className="flex-center-gap mb-2">
        <CornerDownRight size={16} color="var(--primary-accent)" />
        <h4 className="font-semibold" style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
          Suggested Reply
        </h4>
      </div>
      
      <div style={{ position: 'relative' }}>
        <textarea
          className="input-field"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          rows={5}
          style={{ 
            fontSize: '0.9rem',
            lineHeight: '1.5',
            paddingBottom: '48px' // Make room for the button
          }}
        />
        
        <div style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
          <button 
            className={`btn ${copied ? '' : 'btn-secondary'}`}
            onClick={handleCopy}
            style={{ 
              padding: '6px 12px', 
              fontSize: '0.85rem',
              backgroundColor: copied ? 'var(--positive-text)' : undefined,
              color: copied ? 'white' : undefined,
              borderColor: copied ? 'var(--positive-text)' : undefined
            }}
          >
            {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Response</>}
          </button>
        </div>
      </div>
    </div>
  );
}
