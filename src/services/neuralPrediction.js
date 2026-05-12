/**
 * Neural Network Prediction Engine (Simulated)
 * 
 * Simulates a time-series forecasting model (like LSTM) to predict future water contamination.
 */

export const generateTrendData = (days = 7, currentRisk = 50) => {
  const data = [];
  const today = new Date();
  
  let simulatedRisk = currentRisk;
  
  for (let i = 0; i < days; i++) {
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + i);
    
    // Simulate some realistic fluctuation (± 15%)
    const fluctuation = (Math.random() - 0.5) * 30;
    simulatedRisk = Math.max(10, Math.min(95, simulatedRisk + fluctuation));
    
    data.push({
      date: futureDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      riskScore: Math.round(simulatedRisk),
      predictedContaminants: Math.round(simulatedRisk * 0.8), // Correlated mock value
      confidenceInterval: [
        Math.max(0, Math.round(simulatedRisk - 10)),
        Math.min(100, Math.round(simulatedRisk + 10))
      ]
    });
  }
  
  return data;
};
