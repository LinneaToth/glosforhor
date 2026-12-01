import { SpeakButton } from '../../../components/ui';
import type { Lang } from '../questions';
import { languageName, speechLang } from './languages';

/** Högtalarknapp för ett ord på spanska eller svenska. */
export function SayWord({ text, lang }: { text: string; lang: Lang }) {
  return <SpeakButton text={text} lang={speechLang[lang]} label={`Lyssna på ”${text}” på ${languageName[lang]}`} />;
}
