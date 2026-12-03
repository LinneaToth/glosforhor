/** Ett eller flera godtagbara svar. Första värdet visas som "rätt svar". */
export type Answer = string | string[];

export interface WordPair {
  /** Spanska */
  es: Answer;
  /** Svenska */
  sv: Answer;
  /** Valfri förklaring, t.ex. när boken använder en ovanlig betydelse. */
  note?: string;
  /**
   * Fler svar som också ger full poäng när eleven skriver, men som inte visas
   * som "rätt svar" och aldrig blir egna flervalsalternativ. Ex: una → uno, un.
   */
  accept?: Partial<Record<'es' | 'sv', string[]>>;
}

export interface Week {
  year: number;
  /** ISO-veckonummer */
  week: number;
  /** Datum för förhöret i skolan, ÅÅÅÅ-MM-DD */
  testDate?: string;
  /**
   * Språket eleven ska svara på. Utelämnat = båda hållen (standard).
   * Ex: "es" = frågan alltid på svenska, svaret på spanska.
   */
  answerIn?: 'es' | 'sv';
  words: WordPair[];
}
