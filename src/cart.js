/**
 * A cart line: a product price in cents and a quantity.
 * @typedef {{ sku: string, priceCents: number, quantity: number }} Line
 */

/**
 * The total of a cart in cents.
 * @param {Line[]} lines
 * @returns {number}
 */
export function cartTotal(lines) {
  return lines.map((line) => line.priceCents * line.quantity).reduce((sum, value) => sum + value);
}

/**
 * The number of items in a cart.
 * @param {Line[]} lines
 * @returns {number}
 */
export function itemCount(lines) {
  return lines.reduce((count, line) => count + line.quantity, 0);
}

/**
 * Format cents as a price, for example 1250 as "12.50".
 * @param {number} cents
 * @returns {string}
 */
export function formatPrice(cents) {
  return (cents / 100).toFixed(2);
}
