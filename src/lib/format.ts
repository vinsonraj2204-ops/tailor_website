export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
