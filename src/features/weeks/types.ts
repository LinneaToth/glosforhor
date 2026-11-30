/** Ett eller flera godtagbara svar. Första värdet visas som "rätt svar". */
export type Answer = string | string[];

export interface WordPair {
  /** Spanska */
  es: Answer;
  /** Svenska */
  sv: Answer;
  /** Valfri förklaring, t.ex. när boken använder en ovanlig betydelse. */
  note?: string;
}

export interface Week {
  year: number;
  /** ISO-veckonummer */
  week: number;
  words: WordPair[];
}
