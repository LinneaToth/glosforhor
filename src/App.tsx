import { AppShell } from './components/layout/AppShell';
import { Button, Card, ProgressBar, TextField } from './components/ui';

/** Tillfällig startsida som visar grundkomponenterna. Ersätts av förhöret i steg 2. */
export default function App() {
  return (
    <AppShell>
      <h1>Veckans glosor</h1>
      <Card>
        <ProgressBar value={3} max={13} label="Förhörets framsteg" />
        <TextField label="Vad heter “la playa” på svenska?" hint="Skriv ordet" />
        <Button fullWidth>Kontrollera</Button>
        <Button variant="secondary" fullWidth>
          Hoppa över
        </Button>
      </Card>
    </AppShell>
  );
}
