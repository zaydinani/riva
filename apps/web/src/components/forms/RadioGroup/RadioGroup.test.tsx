import { fireEvent, render, screen } from '@testing-library/react';
import { RadioGroup } from './RadioGroup';

const options = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'phone', label: 'Phone call' },
];

describe('RadioGroup', () => {
  it('groups the options under the legend', () => {
    render(<RadioGroup legend="Contact me by" name="contact" options={options} />);
    const group = screen.getByRole('group', { name: 'Contact me by' });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  it('selects one option at a time', () => {
    render(
      <RadioGroup legend="Contact me by" name="contact" options={options} defaultValue="phone" />,
    );
    expect(screen.getByRole('radio', { name: 'Phone call' })).toBeChecked();
    fireEvent.click(screen.getByRole('radio', { name: 'WhatsApp' }));
    expect(screen.getByRole('radio', { name: 'WhatsApp' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Phone call' })).not.toBeChecked();
  });

  it('reads its error with the group', () => {
    render(
      <RadioGroup legend="Contact me by" name="contact" options={options} error="Pick one." />,
    );
    expect(screen.getByRole('group', { name: 'Contact me by' })).toHaveAccessibleDescription(
      'Pick one.',
    );
  });
});
