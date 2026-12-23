/**
 * SuperCalcee Math Evaluation Engine Utility
 * ===========================================
 *
 * Safe mathematical expression parser and evaluator wrapping Math.js.
 * Provides support for trigonometric functions, logarithms, scientific notation,
 * exponentiation, custom variable scopes, and precision-preserving stabilization.
 *
 * @module utils/mathEngine
 * @author SuperCalcee Open Source Team
 * @license MIT
 */

import { evaluate } from 'mathjs';

/**
 * Formats a finite numeric value for display without destroying tiny or huge
 * scientific magnitudes (e.g. Planck constant, elementary charge, solar mass).
 *
 * @param {number} value - Numeric result to format.
 * @returns {number | string} Stabilized number or scientific notation string.
 */
export const formatResultNumber = (value) => {
  if (!Number.isFinite(value)) {
    return Number.isNaN(value) ? 'Error: Undefined result (NaN)' : String(value);
  }
  if (value === 0) return 0;

  // Preserve up to 12 significant digits to eliminate IEEE 754 noise (e.g. 0.1 + 0.2 -> 0.3)
  // without clamping legitimate small physical values (e.g. 1.602e-19, 6.626e-34) to zero.
  return parseFloat(value.toPrecision(12));
};

/**
 * Safely evaluates a mathematical expression string within a given variable scope.
 *
 * @param {string} expression - Math expression string (e.g. "sin(45 * deg) + sqrt(16) * x").
 * @param {Record<string, number>} [scope={}] - Map of variable names to numerical values.
 * @returns {number | string} Evaluated numerical result or descriptive error message string.
 *
 * @example
 * evaluateExpression("m * c^2", { m: 1, c: 299792458 });
 * // returns 89875517873681760
 */
export const evaluateExpression = (expression, scope = {}) => {
  try {
    if (!expression || typeof expression !== 'string') {
      return '0';
    }

    const result = evaluate(expression, scope);

    if (typeof result === 'number') {
      if (!Number.isFinite(result)) {
        return Number.isNaN(result)
          ? 'Error: Undefined result (NaN) — check for division by zero or invalid domain inputs'
          : 'Error: Result overflows finite numeric range (Infinity)';
      }

      // Snap exact floating-point trig cancellation noise (e.g. sin(pi) ≈ 1.22e-16) to 0
      // while never clamping legitimate small physics/quantum values.
      if (
        Math.abs(result) <= Number.EPSILON * 4 &&
        /\b(sin|cos|tan)\s*\(/i.test(expression)
      ) {
        return 0;
      }

      return formatResultNumber(result);
    }

    // Handle mathjs Complex values cleanly instead of returning a raw object to React
    if (result && typeof result === 'object' && 're' in result && 'im' in result) {
      if (Math.abs(result.im) <= Number.EPSILON * 4) {
        return formatResultNumber(result.re);
      }
      return `Error: Complex result (${result.toString()}) — check input domain constraints`;
    }

    return result;
  } catch (err) {
    return `Error: ${err.message}`;
  }
};
