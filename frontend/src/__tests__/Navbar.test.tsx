import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Navbar } from '../components/layout/Navbar';

describe('Navbar', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('clears pinned dropdown when hovering another item and leaving, allowing single-click reopen (R4)', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    );

    const productsBtn = screen.getByRole('button', { name: /products/i });
    const solutionsBtn = screen.getByRole('button', { name: /solutions/i });
    const solutionsLi = solutionsBtn.closest('li');
    expect(solutionsLi).not.toBeNull();

    // 1. Click dropdown A (Products) to pin it open
    fireEvent.click(productsBtn);
    expect(productsBtn.getAttribute('aria-expanded')).toBe('true');
    expect(productsBtn.getAttribute('data-pinned')).toBe('true');
    expect(screen.getByRole('menu')).toBeTruthy();

    // 2. Hover dropdown B (Solutions)
    fireEvent.mouseEnter(solutionsLi!);
    expect(solutionsBtn.getAttribute('aria-expanded')).toBe('true');
    expect(productsBtn.getAttribute('aria-expanded')).toBe('false');

    // 3. Move mouse away and advance timers past 120ms close delay
    fireEvent.mouseLeave(solutionsLi!);
    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(productsBtn.getAttribute('aria-expanded')).toBe('false');
    expect(solutionsBtn.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('menu')).toBeNull();

    // 4. Single-click dropdown A (Products) — must reopen immediately on the first click
    fireEvent.click(productsBtn);
    expect(productsBtn.getAttribute('aria-expanded')).toBe('true');
    expect(productsBtn.getAttribute('data-pinned')).toBe('true');
    expect(screen.getByRole('menu')).toBeTruthy();
  });

  it('resolves Roadmap, Industrial Operations, and Partner Network navigation links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    );

    // Products -> Roadmap
    fireEvent.click(screen.getByRole('button', { name: /products/i }));
    const roadmapLink = screen.getByRole('menuitem', { name: /roadmap/i });
    expect(roadmapLink.getAttribute('href')).toBe('/products/roadmap');

    // Industries -> Industrial Operations
    fireEvent.click(screen.getByRole('button', { name: /industries/i }));
    const industrialOpsLink = screen.getByRole('menuitem', { name: /industrial operations/i });
    expect(industrialOpsLink.getAttribute('href')).toBe('/industries/industrial-operations');

    // About Us -> Partner Network
    fireEvent.click(screen.getByRole('button', { name: /about us/i }));
    const partnerLink = screen.getByRole('menuitem', { name: /partner network/i });
    expect(partnerLink.getAttribute('href')).toBe('/company/partners');
  });
});
