import { useSpeech } from '../../lib/speech';
import { cx } from '../../lib/cx';
import styles from './SpeakButton.module.css';

export interface SpeakButtonProps {
  /** Texten som läses upp */
  text: string;
  /** Språk för uppläsningen, BCP 47 (t.ex. "es-ES") */
  lang: string;
  /** Tillgängligt namn, t.ex. "Lyssna på ordet" */
  label: string;
  className?: string;
}

/** Högtalarknapp som läser upp en text. Visas inte om enheten saknar röst för språket. */
export function SpeakButton({ text, lang, label, className }: SpeakButtonProps) {
  const speech = useSpeech(lang);
  if (!speech.available) return null;

  return (
    <button type="button" className={cx(styles.speak, className)} aria-label={label} onClick={() => speech.speak(text)}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        <path
          d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
