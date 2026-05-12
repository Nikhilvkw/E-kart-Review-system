import React, { useState } from 'react';
import ReviewInput from './ReviewInput';
import ReviewCard from './ReviewCard';
import { analyzeReview, generateReply } from '../services/aiService';
import { LayoutDashboard, MessageSquare, CheckCircle, AlertTriangle, Inbox } from 'lucide-react';

export default function ReviewDashboard() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      text: "I absolutely love the new features in the latest update. The interface is much cleaner and faster!",
      timestamp: Date.now() - 3600000,
      analysis: { sentiment: 'Positive', keywords: [
        { word: 'love', type: 'positive' },
        { word: 'features', type: 'neutral' },
        { word: 'interface', type: 'neutral' },
        { word: 'faster', type: 'positive' }
      ] },
      aiReply: "Hi there,\n\nThank you so much for your wonderful review! We're thrilled to hear that you love the new features and find the interface faster and cleaner. Your support means the world to us. We look forward to bringing you even more improvements!\n\nBest regards,\nCustomer Success Team"
    },
    {
      id: 2,
      text: "The delivery was extremely slow, and the package arrived damaged. Very disappointed.",
      timestamp: Date.now() - 86400000,
      analysis: { sentiment: 'Negative', keywords: [
        { word: 'slow', type: 'negative' },
        { word: 'package', type: 'neutral' },
        { word: 'damaged', type: 'negative' },
        { word: 'disappointed', type: 'negative' }
      ] },
      aiReply: "Dear customer,\n\nWe are sincerely sorry to hear about your negative experience with the slow delivery and damaged package. This is certainly not the standard we strive for. Please reach out to our support team directly at support@example.com with your order details so we can make this right for you immediately.\n\nWarm regards,\nCustomer Service"
    }
  ]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleNewReview = async (text) => {
    setIsAnalyzing(true);
    
    try {
      const analysis = await analyzeReview(text);
      const aiReply = await generateReply(text, analysis);
      
      const newReview = {
        id: Date.now(),
        text,
        timestamp: Date.now(),
        analysis,
        aiReply
      };
      
      setReviews([newReview, ...reviews]);
    } catch (error) {
      console.error("Failed to process review:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const stats = {
    total: reviews.length,
    positive: reviews.filter(r => r.analysis?.sentiment === 'Positive').length,
    negative: reviews.filter(r => r.analysis?.sentiment === 'Negative').length,
  };

  return (
    <div className="app-container">
      <div className="page-header">
        <div className="flex-center-gap mb-2">
          <LayoutDashboard size={28} className="text-primary" style={{ color: 'var(--primary-accent)' }} />
          <h1>Customer Insight</h1>
        </div>
        <p>AI-powered review analysis and automated reply generator.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        <div className="card" style={{ padding: '20px' }}>
          <div className="text-muted mb-2 flex-center-gap"><Inbox size={16}/> Total Reviews</div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>{stats.total}</div>
        </div>
        <div className="card" style={{ padding: '20px' }}>
          <div className="text-muted mb-2 flex-center-gap"><CheckCircle size={16} color="var(--positive-text)" /> Positive</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)' }}>{stats.positive}</div>
        </div>
        <div className="card" style={{ padding: '20px' }}>
          <div className="text-muted mb-2 flex-center-gap"><AlertTriangle size={16} color="var(--negative-text)" /> Negative</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)' }}>{stats.negative}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
        <div>
          <ReviewInput onSubmit={handleNewReview} isAnalyzing={isAnalyzing} />
        </div>
        
        <div>
          <div className="flex-center-between mb-4">
            <h3 className="font-semibold" style={{ fontSize: '1.25rem' }}>Recent Activity</h3>
            <span className="text-muted" style={{ fontSize: '0.85rem' }}>Showing latest {reviews.length} reviews</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {reviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
