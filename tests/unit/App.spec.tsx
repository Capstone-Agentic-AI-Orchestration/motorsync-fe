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

  it('uses the supplied telephone number and directions link for primary actions', () => {
    const html = renderToString(<App />);
    expect(html).toContain('href="tel:+639274730795"');
    expect(html).toContain('Call MotorSync at 0927 473 0795');
    expect(html).toContain('https://www.google.com/maps/search/?api=1&amp;query=MotorSync');
    expect(html).toContain('target="_blank"');
  });

  it('provides a consistent footer with available shop information and quick links', () => {
    const html = renderToString(<App />);
    expect(html).toContain('aria-label="Footer quick links"');
    expect(html).toContain('Call 0927 473 0795');
    expect(html).toContain('Address not provided.');
    expect(html).toContain('©');
  });

  it('lists the required services and informational parts section without purchase behavior', () => {
    const html = renderToString(<App />);
    for (const service of ['Tune-ups', 'Oil changes', 'Brakes &amp; tires', 'Diagnostics', 'Engine rebuilds']) {
      expect(html).toContain(service);
    }
    expect(html).toContain('id="parts"');
    expect(html).toContain('Current inventory and carried brand names were not provided.');
    expect(html).toContain('Ask about availability');
    expect(html).not.toMatch(/\b(?:add to cart|checkout|buy now|price)\b/i);
  });

  it('uses only available shop facts and reports missing expertise details and gallery imagery', () => {
    const html = renderToString(<App />);
    expect(html).toContain('local motor shop focused on dependable service and thoughtful repairs');
    expect(html).toContain('mechanic experience, and certifications have not been provided');
    expect(html).toContain('id="gallery"');
    expect(html).toContain('No shop or repair imagery was available for this build.');
    expect(html).toContain('aspect-[4/3]');
  });
});
