export function parseQuery(rawQuery: string) {
  let q = rawQuery.toLowerCase().trim();
  let maxPrice = Infinity;
  let sortType: 'none' | 'cheap' | 'expensive' = 'none';

  // Match price constraints (e.g. "under $50", "below 100", "less than 2k")
  const priceMatch = q.match(/(?:under|below|less than)\s+\$?(\d+)(k?)/i);
  if (priceMatch) {
    const amount = parseInt(priceMatch[1], 10);
    const multiplier = priceMatch[2].toLowerCase() === 'k' ? 1000 : 1;
    maxPrice = amount * multiplier;
    q = q.replace(priceMatch[0], '');
  }

  // Match sort preferences
  if (q.includes('cheap') || q.includes('lowest')) {
    sortType = 'cheap';
    q = q.replace(/(cheap|lowest)/g, '');
  } else if (q.includes('expensive') || q.includes('highest')) {
    sortType = 'expensive';
    q = q.replace(/(expensive|highest)/g, '');
  }

  const keywords = q.replace(/\s+/g, ' ').trim();
  return { keywords, maxPrice, sortType };
}
