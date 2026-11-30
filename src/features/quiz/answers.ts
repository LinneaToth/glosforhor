import type { Answer } from '../weeks/types';

export function toList(answer: Answer): string[] {
  return Array.isArray(answer) ? answer : [answer];
}

export function display(answer: Answer): string {
  return toList(answer).join(', ');
}
