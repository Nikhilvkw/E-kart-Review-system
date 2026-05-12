/**
 * Fuzzy Logic Engine for HydroSense AI
 * 
 * Simulates a Fuzzy Inference System that takes crisp inputs (pH, Turbidity, Contaminants)
 * and calculates a unified 'Risk Score' (0-100%).
 */

// Membership functions for pH (Safe is 6.5 - 8.5)
const getPhRisk = (ph) => {
  if (ph >= 6.5 && ph <= 8.5) return 0; // Completely safe
  if (ph < 5.0 || ph > 10.0) return 100; // Critical danger
  
  // Fuzzy boundaries
  if (ph < 6.5) return ((6.5 - ph) / 1.5) * 100;
  return ((ph - 8.5) / 1.5) * 100;
};

// Membership functions for Turbidity (NTU) (Safe < 5, Warning < 10)
const getTurbidityRisk = (ntu) => {
  if (ntu < 5) return 0;
  if (ntu > 15) return 100;
  return ((ntu - 5) / 10) * 100;
};

// Membership functions for Contaminants (ppm)
const getContaminantRisk = (ppm) => {
  if (ppm < 10) return 0;
  if (ppm > 50) return 100;
  return ((ppm - 10) / 40) * 100;
};

/**
 * Calculates a unified risk score using simulated center-of-gravity defuzzification.
 * @param {Object} metrics - The water metrics { ph, turbidity, contaminants }
 * @returns {number} Risk Score from 0 to 100
 */
export const calculateRiskScore = (metrics) => {
  const phRisk = getPhRisk(metrics.ph || 7.0);
  const turbRisk = getTurbidityRisk(metrics.turbidity || 0);
  const contRisk = getContaminantRisk(metrics.contaminants || 0);

  // Apply weights (Rules): Contaminants are most dangerous, then Turbidity, then pH
  const weightedRisk = (phRisk * 0.2) + (turbRisk * 0.3) + (contRisk * 0.5);
  
  // Return clamped between 0 and 100
  return Math.min(100, Math.max(0, Math.round(weightedRisk)));
};

/**
 * Determines the status enum based on risk score.
 */
export const getRiskStatus = (score) => {
  if (score < 30) return { label: 'Safe', color: 'text-green-500', bg: 'bg-green-500/20' };
  if (score < 70) return { label: 'Warning', color: 'text-yellow-500', bg: 'bg-yellow-500/20' };
  return { label: 'Critical', color: 'text-red-500', bg: 'bg-red-500/20' };
};
