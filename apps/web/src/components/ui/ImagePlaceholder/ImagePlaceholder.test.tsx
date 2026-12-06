import { render, screen } from '@testing-library/react';
import { ImagePlaceholder } from './ImagePlaceholder';

describe('ImagePlaceholder', () => {
  it('is an image with a description', () => {
    render(<ImagePlaceholder label="Terrace over the bay" caption="Photo · Terrace" ratio="3:2" />);
    const image = screen.getByRole('img', { name: 'Terrace over the bay' });
    expect(image).toHaveStyle({ aspectRatio: '3 / 2' });
  });
});
