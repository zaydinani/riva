import { render, screen } from '@testing-library/react';
import { Accordion } from './Accordion';

const items = [
  { id: 'fees', title: 'Do you charge buyers a fee?', content: 'Yes, shown before any viewing.' },
  { id: 'visit', title: 'Can I visit from abroad?', content: 'Yes, on a video call.' },
];

describe('Accordion', () => {
  it('keeps every answer in the page, closed by default', () => {
    const { container } = render(<Accordion items={items} />);
    expect(screen.getByText('Yes, on a video call.')).toBeInTheDocument();
    expect(container.querySelectorAll('details[open]')).toHaveLength(0);
  });

  it('opens the default item', () => {
    const { container } = render(<Accordion items={items} defaultOpenId="visit" />);
    expect(container.querySelector('details[open]')).toHaveAttribute('id', 'visit');
  });

  it('shares one name when only one item may be open', () => {
    const { container } = render(<Accordion items={items} exclusive />);
    const names = [...container.querySelectorAll('details')].map((d) => d.getAttribute('name'));
    expect(names[0]).toBeTruthy();
    expect(names[0]).toBe(names[1]);
  });
});
