export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export const pctOff = (price: number, mrp: number) =>
  mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

export const addDays = (d: Date, n: number) => {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
};

export const shortDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export const fullDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

export const genId = (prefix: string) =>
  prefix + Math.floor(100000 + Math.random() * 900000).toString();
