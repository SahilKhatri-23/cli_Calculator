// Calculator Mode Configuration (Programmer Mode: 0-decimal integer precision)
export const CALC_MODE = "programmer";
export const DEFAULT_PRECISION = 0;

export function evaluateCommand(input) {
  const trimmed = input.trim();

  if (!trimmed) return "";
  if (trimmed.toLowerCase() === "help") {
    return `Mode: ${CALC_MODE} | Commands: math expressions (e.g. 5 + 3 * 2), help, clear`;
  }

  // Allow only safe math characters
  if (!/^[0-9+\-*/().%\s]+$/.test(trimmed)) {
    return "Error: Invalid characters. Use numbers and + - * / ( ) %";
  }

  try {
    const result = Function(`"use strict"; return (${trimmed})`)();
    if (typeof result !== "number" || Number.isNaN(result) || !Number.isFinite(result)) {
      return "Error: Invalid calculation";
    }
    return Number(result.toFixed(DEFAULT_PRECISION)).toString();
  } catch {
    return "Error: Syntax error in expression";
  }
}
