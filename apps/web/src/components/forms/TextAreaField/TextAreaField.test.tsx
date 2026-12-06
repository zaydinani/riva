import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { TextAreaField } from './TextAreaField';

describe('TextAreaField', () => {
  it('renders a labelled text area', () => {
    renderWithIntl(<TextAreaField label="Message" optional />);
    expect(screen.getByRole('textbox', { name: /Message/ }).tagName).toBe('TEXTAREA');
  });
});
