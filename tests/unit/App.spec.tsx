import { renderToString } from 'react-dom/server';

import { App, submitInquiry, validateInquiry } from '../../src/App';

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
    expect(html).not.toContain('google.com/maps');
    expect(html).not.toContain('Get Directions');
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
    expect(html).toContain('No workshop photos yet.');
    expect(html).toContain('We don’t have verified shop or completed-work images to show right now.');
    expect(html).not.toContain('Gallery photo');
  });

  it('renders contact details and the accessible inquiry form', () => {
    const html = renderToString(<App />);
    expect(html).toContain('Shop address not provided.');
    expect(html).toContain('Facebook and Messenger links were not provided.');
    expect(html).toContain('type="email"');
    expect(html).toContain('Send inquiry');
  });

  it('validates fields before submission', () => {
    const valid = { name: 'Rider', email: 'rider@example.com', phone: '+63 927 473 0795', message: 'Please check my bike.' };
    expect(validateInquiry({ ...valid, name: ' ' })).toContain('name');
    expect(validateInquiry({ ...valid, email: 'bad-email' })).toContain('email');
    expect(validateInquiry({ ...valid, email: 'rider @example.com' })).toContain('email');
    expect(validateInquiry({ ...valid, email: '  rider@example.com  ' })).toBeNull();
    expect(validateInquiry({ ...valid, phone: '123' })).toContain('phone');
    expect(validateInquiry({ ...valid, message: '' })).toContain('message');
    expect(validateInquiry(valid)).toBeNull();
  });

  it('submits the inquiry contract and receives the success response', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'Thanks for your inquiry.' }), { status: 201 }),
    );
    await expect(submitInquiry({ name: 'Rider', email: '  rider@example.com  ', message: 'Help please' }))
      .resolves.toEqual({ message: 'Thanks for your inquiry.' });
    expect(fetchSpy).toHaveBeenCalledWith(expect.stringMatching(/inquiries$/), expect.objectContaining({
      method: 'POST',
      body: expect.stringContaining('"email":"rider@example.com"'),
    }));
    fetchSpy.mockRestore();
  });

  it('returns server validation errors for error feedback', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ error: 'Please check your email.' }), { status: 400 }),
    );
    await expect(submitInquiry({ name: 'Rider', email: 'rider@example.com', message: 'Hello' }))
      .rejects.toMatchObject({ status: 400, message: 'Please check your email.' });
    fetchSpy.mockRestore();
  });
});
