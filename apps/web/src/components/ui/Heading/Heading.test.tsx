import { screen } from '@testing-library/react';
import { useTranslations } from 'next-intl';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Heading, emphasis } from './Heading';

function Sample() {
  const t = useTranslations('home.hero');
  return (
    <Heading as="h1" size="5xl">
      {t.rich('title', { em: emphasis })}
    </Heading>
  );
}

describe('Heading', () => {
  it('renders the level asked for with the italic keyword', () => {
    renderWithIntl(<Sample />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Homes across Morocco');
    expect(heading.querySelector('em')).toHaveTextContent('Morocco');
  });

  it('keeps the keyword in other languages', () => {
    renderWithIntl(<Sample />, { locale: 'ar' });
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.querySelector('em')).toHaveTextContent('المغرب');
  });
});
