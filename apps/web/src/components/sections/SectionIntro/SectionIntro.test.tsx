import { render, screen } from '@testing-library/react';
import { SectionIntro } from './SectionIntro';

describe('SectionIntro', () => {
  it('renders the eyebrow, a level-2 heading with its id, the text and the action', () => {
    render(
      <SectionIntro
        eyebrow="Who we are"
        title={
          <>
            A small agency that knows the <em>street</em>
          </>
        }
        titleId="who-title"
        text="One rule."
        action={<a href="#team">Meet the team</a>}
      />,
    );
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('A small agency that knows the street');
    expect(heading).toHaveAttribute('id', 'who-title');
    expect(screen.getByText('Who we are')).toBeInTheDocument();
    expect(screen.getByText('One rule.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Meet the team' })).toBeInTheDocument();
  });
});
