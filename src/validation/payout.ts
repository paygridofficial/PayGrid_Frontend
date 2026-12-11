import { formatNaira } from "@/lib/format";

export const MIN_WITHDRAWAL = 1000; // PLACEHOLDER: confirm the real minimum

export function validateWithdrawal(
  input: string,
  available: number,
): string | undefined {
  const value = Number(input);
  if (!input.trim() || !Number.isInteger(value))
    return "Enter a whole amount in naira.";
  if (value < MIN_WITHDRAWAL)
    return `The smallest withdrawal is ${formatNaira(MIN_WITHDRAWAL)}.`;
  if (value > available) return "That is more than your available balance.";
  return undefined;
}
