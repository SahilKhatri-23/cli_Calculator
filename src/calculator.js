// Unified Calculator Mode Configuration (Standard, Scientific, and Programmer)
export const CALC_MODES = {
  standard: { precision: 2, label: "Standard" },
  scientific: { precision: 6, label: "Scientific" },
  programmer: { precision: 0, label: "Programmer" },
};
export const CALC_MODE = "standard";
export const DEFAULT_PRECISION = CALC_MODES[CALC_MODE].precision;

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
