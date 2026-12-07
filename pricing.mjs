// All monetary values are represented as integer cents.
const MAX = 1_000_000_000;
function integer(value, name, max = MAX) {
  if (!Number.isSafeInteger(value) || value < 0 || value > max) throw new RangeError(`${name} must be a nonnegative integer no greater than ${max}`);
  return value;
}
export function quote({ hours, rate, expenses, contingency, discount, deposit }) {
  integer(hours, 'hours', 10000); integer(rate, 'rate'); integer(expenses, 'expenses');
  for (const [name, value] of Object.entries({ contingency, discount, deposit })) integer(value, name, 100);
  const labor = hours * rate;
  const reserve = Math.round(labor * contingency / 100);
  const subtotal = labor + expenses + reserve;
  const savings = Math.round(subtotal * discount / 100);
  const total = subtotal - savings;
  const upfront = Math.round(total * deposit / 100);
  return { labor, reserve, subtotal, savings, total, upfront, balance: total - upfront };
}
