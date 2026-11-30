import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar, TextField } from '.';

describe('TextField', () => {
  it('kopplar etikett, tips och fel till fältet', () => {
    render(<TextField label="Svar" hint="Skriv ordet" error="Fel svar" />);
    const input = screen.getByLabelText('Svar');
    expect(input).toHaveAccessibleDescription('Skriv ordet Fel svar');
    expect(input).toBeInvalid();
  });
});

describe('ProgressBar', () => {
  it('begränsar värdet och beskriver det i text', () => {
    render(<ProgressBar value={20} max={13} label="Framsteg" />);
    const bar = screen.getByRole('progressbar', { name: 'Framsteg' });
    expect(bar).toHaveAttribute('aria-valuenow', '13');
    expect(bar).toHaveAttribute('aria-valuetext', '13 av 13');
  });
});
