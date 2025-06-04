// src/Data/WalletData.js

export const data1 = [
  { ser1: 0.3, ser2: 4 },
  { ser1: 2, ser2: 16 },
  { ser1: 3, ser2: 8 }
];

export const data2 = [
  { ser1: 1, ser2: 7 },
  { ser1: 4, ser2: 1 },
  { ser1: 6, ser2: 8 }
];

// NEW: Complex line with many data points
export const data3 = Array.from({ length: 50 }, (_, i) => {
  const x = i * 0.2;
  const y = Math.sin(x) * 10 + 10 + Math.random() * 2; // Sinusoidal + noise
  return { ser1: x, ser2: y };
});
