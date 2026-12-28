import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('App interactive experience & content', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline test')));
  });

  it('renders Shubham identity, outdoor photo without blazer avatar, and omits private details', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Shubham Raghawant/i })).toBeInTheDocument();
    expect(screen.getAllByText(/DO WHAT YOU CAN'T/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Pune ↔ Alibag, India/i).length).toBeGreaterThan(0);

    const trailPhoto = screen.getByAltText(/Shubham Raghawant outdoors on a mountain trail/i);
    expect(trailPhoto).toHaveAttribute('src', expect.stringContaining('shubham-trek.jpg'));

    // Ensure old GitHub blazer avatar URL is never used anywhere.
    const images = screen.getAllByRole('img');
    for (const img of images) {
      expect(img.getAttribute('src')).not.toMatch(/avatars\.githubusercontent\.com/);
    }

    // Ensure private street address, financial details, and removed projects never appear.
    expect(document.body.textContent).not.toMatch(/House No\.|Lane\s*\d|Pune-61/i);
    expect(document.body.textContent).not.toMatch(/\bsalary\b|\bloan\b|\bEMI\b/i);
    expect(document.body.textContent).not.toMatch(/RentFlow/i);
  });

  it('renders all social channels and clickable phone/WhatsApp/email links', () => {
    render(<App />);
    expect(
      screen.getByRole('link', { name: /Connect on Instagram/i }),
    ).toHaveAttribute('href', 'https://www.instagram.com/raghawant_shubham_rs/');
    expect(screen.getByRole('link', { name: /Connect on X \(Twitter\)/i })).toHaveAttribute(
      'href',
      'https://x.com/SRaghawant',
    );
    expect(screen.getByRole('link', { name: /Connect on Threads/i })).toHaveAttribute(
      'href',
      'https://www.threads.com/@raghawant_shubham_rs',
    );
    expect(screen.getByRole('link', { name: /Connect on Bluesky/i })).toHaveAttribute(
      'href',
      'https://bsky.app/profile/sraghawant.bsky.social',
    );
    expect(screen.getByRole('link', { name: /Connect on LinkedIn/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/shubham-raghawant',
    );
    expect(screen.getByRole('link', { name: 'Call' })).toHaveAttribute(
      'href',
      'tel:+919146390766',
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/919146390766',
    );
  });

  it('supports tabbed toys, terminal commands, bubble wrap, and project modal', async () => {
    render(<App />);

    // Switch to Terminal tab and run commands
    fireEvent.click(screen.getByRole('tab', { name: /Terminal/i }));
    const input = screen.getByLabelText(/Interactive terminal input/i);
    fireEvent.change(input, { target: { value: 'podcasts' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getAllByText(/Waveform: The MKBHD Podcast/i).length).toBeGreaterThan(0);

    fireEvent.change(input, { target: { value: 'gear' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getAllByText(/MacBook Air M5/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Logitech MX Master 4/i).length).toBeGreaterThan(0);

    // Switch to Bubble Wrap tab and pop a bubble
    fireEvent.click(screen.getByRole('tab', { name: /Bubble Wrap/i }));
    const bubble1 = screen.getByRole('button', { name: /Bubble 1 unpopped/i });
    fireEvent.click(bubble1);
    expect(screen.getByRole('button', { name: /Bubble 1 popped/i })).toBeInTheDocument();

    // Open Architecture Modal on first project and close with Escape
    const archButtons = screen.getAllByRole('button', { name: 'Architecture' });
    fireEvent.click(archButtons[0]);
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });

    // Empty search state shows clear filters action
    const search = screen.getByLabelText(/Search projects/i);
    fireEvent.change(search, { target: { value: 'nonexistent-xyz-999' } });
    expect(screen.getByText(/No matching projects found/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Clear filters/i }));
    expect(screen.getAllByRole('button', { name: 'Architecture' }).length).toBeGreaterThan(0);

    // Command palette opens via keyboard shortcut and supports arrow navigation + Escape
    fireEvent.keyDown(window, { key: 'k', metaKey: true });
    const cmdInput = await screen.findByLabelText(/Command search/i);
    expect(cmdInput).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    expect(screen.getAllByRole('option')[1]).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(window, { key: 'Escape' });
  });
});
