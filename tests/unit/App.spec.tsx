import { renderToString } from 'react-dom/server';

import { App } from '../../src/App';

describe('MotorSync homepage', () => {
  it('renders desktop and mobile navigation links to the main sections', () => {
    const html = renderToString(<App />);
    expect(html).toContain('aria-label="Main navigation"');
    expect(html).toContain('aria-label="Mobile navigation"');
    expect(html).toContain('href="#services"');
    expect(html).toContain('href="#about"');
    expect(html).toContain('href="#gallery"');
    expect(html).toContain('href="#contact"');
  });

  it('shows the shop overview, tagline, and available hours status', () => {
    const html = renderToString(<App />);
    expect(html).toContain('Your ride.');
    expect(html).toContain('Our craft.');
    expect(html).toContain('local motor shop');
    expect(html).toContain('Operating hours');
    expect(html).toContain('Hours not provided.');
  });

  it('uses telephone and directions links for the primary actions', () => {
    const html = renderToString(<App />);
    expect(html).toContain('href="tel:"');
    expect(html).toContain('https://www.google.com/maps/search/?api=1&amp;query=MotorSync');
    expect(html).toContain('target="_blank"');
  });

  it('provides a consistent footer with shop information and quick links', () => {
    const html = renderToString(<App />);
    expect(html).toContain('aria-label="Footer quick links"');
    expect(html).toContain('Local motor shop. Phone number and address not provided.');
    expect(html).toContain('©');
  });
});
