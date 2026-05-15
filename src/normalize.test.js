import { describe, it, expect } from 'vitest';
import { normalizePosts } from './normalize.js';

describe('normalizePosts', () => {
  it('flattens nested posts', () => {
    const map = normalizePosts({
      data: {
        posts: [{ id: 1, attributes: { title: 'Hi' } }],
      },
    });
    expect(map[1].title).toBe('Hi');
  });
});
