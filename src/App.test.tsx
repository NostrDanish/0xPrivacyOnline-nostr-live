import { render } from '@testing-library/react';
import { test, vi } from 'vitest';

import App from './App';

vi.mock('@/components/NostrProvider', () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock('@/components/NostrSync', () => ({
  NostrSync: () => null,
}));

test('App renders its routed interface without opening external Nostr connections', () => {
  render(<App />);
});
