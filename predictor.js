// predictor.js
export function getPatternFromHistory(history) {
  return history.map(h => (h.Tong >= 11 ? 't' : 'x')).join('');
}

export function predictNext(pattern) {
  if (pattern.length < 6) {
    return { duDoan: "Chưa đủ dữ liệu", doTinCay: "0%" };
  }
  const lastChar = pattern.slice(-1);
  const counts = { t: 0, x: 0 };
  for (let i = 0; i < pattern.length; i++) {
    counts[pattern[i]]++;
  }
  const total = counts.t + counts.x;
  const duDoan = lastChar === 't' ? 'Xỉu' : 'Tài';
  const doTinCay = ((Math.max(counts.t, counts.x) / total) * 100).toFixed(1) + '%';
  return { duDoan, doTinCay };
}