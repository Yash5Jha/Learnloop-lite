

/**
 * Formats a number as an Indian Rupee (INR) currency string.
 * @param amount The number to format.
 * @returns A string like "₹999" or "₹2,499.50".
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};