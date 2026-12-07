import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getCityAdvisors } from '@/lib/data/listings';
import { CityAdvisors } from './CityAdvisors';

const whatsappHref = (message: string) =>
  `https://wa.me/212600000000?text=${encodeURIComponent(message)}`;

describe('CityAdvisors', () => {
  it('puts the sales advisor first and lists the others', async () => {
    renderWithIntl(
      <CityAdvisors
        city="casablanca"
        advisors={await getCityAdvisors('casablanca')}
        whatsappHref={whatsappHref}
      />,
    );
    expect(screen.getByText('Yasmine El Amrani').nextSibling).toHaveTextContent(
      'Sales in Casablanca',
    );
    expect(screen.getByRole('link', { name: 'Message Yasmine on WhatsApp' })).toHaveAttribute(
      'href',
      whatsappHref('Hello Yasmine, I am looking at homes in Casablanca.'),
    );
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Also in Casablanca');
    expect(screen.getByText('Karim Tahiri')).toBeInTheDocument();
    expect(screen.getByText('Salma Idrissi')).toBeInTheDocument();
  });
});
