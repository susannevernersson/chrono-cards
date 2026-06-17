import { describe, expect, it } from 'vitest';
import { generateRoomCode } from './roomCode';

describe('room code generation', () => {
  it('creates short human-readable room codes', () => {
    const code = generateRoomCode();
    expect(code).toMatch(/^[A-Z2-9]{5}$/);
    expect(code).not.toMatch(/[IO01]/);
  });
});
