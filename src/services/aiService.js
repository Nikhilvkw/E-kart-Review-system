// Simulated AI Service for Customer Review Analysis and Reply Generation

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const positiveKeywords = [
  'great', 'amazing', 'excellent', 'good', 'love', 'perfect', 'awesome', 'best', 'helpful',
  'fantastic', 'wonderful', 'brilliant', 'superb', 'outstanding', 'phenomenal', 'impressive',
  'stellar', 'exceptional', 'delightful', 'pleased', 'satisfied', 'glad', 'happy', 'enjoy',
  'recommend', 'beautiful', 'gorgeous', 'fast', 'quick', 'responsive', 'smooth', 'easy', 'seamless',
  'fabulous', 'marvelous', 'splendid', 'glorious', 'magnificent', 'super', 'cool', 'neat',
  'handy', 'useful', 'valuable', 'worth', 'stunning', 'breathtaking', 'magic', 'magical',
  'flawless', 'impeccable', 'top-notch', 'first-class', 'premium', 'luxurious', 'elegant',
  'sleek', 'stylish', 'modern', 'intuitive', 'user-friendly', 'clear', 'simple', 'breeze',
  'saving', 'winner', 'favorite', 'favourite', 'obsessed', 'addicted', 'surpassed', 'exceeded'
];

const negativeKeywords = [
  'bad', 'terrible', 'awful', 'poor', 'worst', 'hate', 'broken', 'issue', 'problem', 'slow', 'late',
  'horrible', 'disgusting', 'garbage', 'trash', 'useless', 'defective', 'faulty', 'unacceptable',
  'disappointing', 'disappointed', 'upset', 'angry', 'frustrated', 'frustrating', 'annoying', 'bug', 'crash',
  'fail', 'waste', 'ridiculous', 'unprofessional', 'rude', 'dirty', 'unhappy', 'ruined',
  'dreadful', 'appalling', 'atrocious', 'abysmal', 'lousy', 'pathetic', 'worthless', 'junk',
  'crap', 'scam', 'fraud', 'rip-off', 'ripoff', 'joke', 'nightmare', 'disaster', 'mess',
  'clunky', 'confusing', 'complicated', 'difficult', 'hard', 'impossible', 'stuck', 'freeze',
  'frozen', 'glitch', 'glitchy', 'error', 'mistake', 'flaw', 'incompetent', 'ignorant', 'lazy',
  'unhelpful', 'unresponsive', 'ignored', 'delayed', 'missing', 'lost', 'damaged', 'scratched',
  'ugly', 'hideous', 'cheap', 'flimsy', 'broke'
];

export async function analyzeReview(reviewText) {
  // Simulate network delay for realism
  await sleep(1500);

  const text = reviewText.toLowerCase();
  
  let posCount = 0;
  let negCount = 0;
  let extractedKeywords = [];

  positiveKeywords.forEach(word => {
    if (text.includes(word)) {
      posCount++;
      if (!extractedKeywords.some(kw => kw.word === word)) extractedKeywords.push({ word, type: 'positive' });
    }
  });

  negativeKeywords.forEach(word => {
    if (text.includes(word)) {
      negCount++;
      if (!extractedKeywords.some(kw => kw.word === word)) extractedKeywords.push({ word, type: 'negative' });
    }
  });

  // Extract some general nouns/topics (mocked by picking long words)
  const words = text.split(/[\s,.-]+/);
  words.forEach(word => {
    if (word.length > 6 && !positiveKeywords.includes(word) && !negativeKeywords.includes(word) && extractedKeywords.length < 5) {
      if (!extractedKeywords.some(kw => kw.word === word)) extractedKeywords.push({ word, type: 'neutral' });
    }
  });

  let sentiment = 'Positive';
  if (negCount > posCount) sentiment = 'Negative';

  return {
    sentiment,
    keywords: extractedKeywords.slice(0, 4) // Max 4 keywords
  };
}

export async function generateReply(reviewText, analysis) {
  // Simulate generation delay
  await sleep(2000);

  const { sentiment, keywords } = analysis;
  
  let reply = '';
  
  if (sentiment === 'Positive') {
    reply = `Hi there,\n\nThank you so much for your wonderful review! We're thrilled to hear that you had a great experience`;
    if (keywords.length > 0) {
      reply += `, especially regarding ${keywords[0].word}. `;
    } else {
      reply += `. `;
    }
    reply += `Your support means the world to us. We look forward to serving you again!\n\nBest regards,\nCustomer Success Team`;
  } else if (sentiment === 'Negative') {
    reply = `Dear customer,\n\nWe are sincerely sorry to hear about your negative experience. This is certainly not the standard we strive for. `;
    if (keywords.length > 0) {
      reply += `We apologize for the issues you faced with ${keywords[0].word}. `;
    }
    reply += `Please reach out to our support team directly at support@example.com with your order details so we can make this right for you immediately.\n\nWarm regards,\nCustomer Service`;
  }

  return reply;
}
