import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { brand } from '@/brand.config';
import { getAdvisors } from '@/lib/data/listings';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ContactOffices } from './ContactOffices';

const whatsappHref = (message: string) => `https://wa.me/1?text=${encodeURIComponent(message)}`;

describe('ContactOffices', () => {
  it('shows every office with its phone and WhatsApp message', () => {
    renderWithIntl(<ContactOffices advisors={{}} whatsappHref={whatsappHref} />);
    const offices = screen
      .getAllByRole('listitem')
      .filter((item) => item.parentElement?.tagName === 'UL');
    expect(offices.length).toBeGreaterThanOrEqual(brand.contact.offices.length);
    const whatsapp = screen.getByRole('link', { name: 'Message the Tangier office on WhatsApp' });
    expect(whatsapp).toHaveAttribute(
      'href',
      whatsappHref('Hello, I would like to visit the Tangier office.'),
    );
    expect(screen.getAllByRole('link', { name: '+212 5 39 94 27 15' })[0]).toHaveAttribute(
      'href',
      'tel:+212539942715',
    );
    expect(screen.queryByText('Your advisor')).not.toBeInTheDocument();
  });

  it('names the advisor of an office when there is one', async () => {
    const omar = (await getAdvisors()).find((advisor) => advisor.name === 'Omar')!;
    renderWithIntl(<ContactOffices advisors={{ marrakech: omar }} whatsappHref={whatsappHref} />);
    const advisorTerm = screen.getByText('Your advisor');
    expect(within(advisorTerm.parentElement!).getByText(/^Omar Benali, /)).toBeInTheDocument();
    expect(screen.getAllByText('Your advisor')).toHaveLength(1);
  });
});
