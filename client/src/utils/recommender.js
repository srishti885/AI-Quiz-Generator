import * as brain from 'brain.js';

// Ye model user ke performance patterns seekhta hai
const net = new brain.NeuralNetwork();

// Training Data: [Accuracy (0-1), Speed (seconds)]
net.train([
  { input: [0.9, 10], output: { hard: 1 } },   // High accuracy + Fast = Give Hard
  { input: [0.5, 30], output: { medium: 1 } }, // Mid accuracy + Mid speed = Give Medium
  { input: [0.2, 60], output: { easy: 1 } }    // Low accuracy + Slow = Give Easy
]);

export const predictNextDifficulty = (accuracy, time) => {
  const result = net.run([accuracy, time]);
  // Sabse zyada probability wali difficulty return karega
  return Object.keys(result).reduce((a, b) => result[a] > result[b] ? a : b);
};