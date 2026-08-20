import '@testing-library/jest-dom/vitest'
import { beforeEach, vi } from 'vitest'

// jsdom doesn't implement matchMedia.
window.matchMedia ??= vi.fn().mockImplementation((query: string) => ({
  matches: false,
  media: query,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
}))

beforeEach(() => {
  localStorage.clear()
})
