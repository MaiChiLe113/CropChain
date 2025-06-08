/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: ManageData
 * - Description: numbers for manage section in manage page
 */

// data1: earnings throughout a single day (hourly)
export const data1 = Array.from({ length: 24 }, (_, hour) => ({
  ser1: new Date(2025, 5, 1, hour),
  ser2: Math.round(1 + Math.random() * 5), // random ETH between 1–6
}));

// data2: earnings per day in a week
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const data2 = days.map((_, i) => ({
  ser1: new Date(2025, 5, 2 + i), // Mon–Sun in June 2025
  ser2: Math.round(5 + Math.random() * 10), // random ETH between 5–15
}));

// data3: earnings over a full month (30 days)
export const data3 = Array.from({ length: 30 }, (_, i) => ({
  ser1: new Date(2025, 5, i + 1),
  ser2: Math.round(3 + Math.random() * 7), // random ETH between 3–10
}));
