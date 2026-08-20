/**
 * Formats a number as Rupiah-style currency to match the source design
 * (e.g. 2500000 -> "Rp 2.500.000").
 */
export const formatPrice = (value) => {
  if (value === null || value === undefined) return '';
  const formatted = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${formatted}`;
};
