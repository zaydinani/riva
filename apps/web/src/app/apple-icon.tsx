import { ImageResponse } from 'next/og';
import { Mark } from './icon';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Home-screen icon on iPhone: the favicon drawn larger. */
export default function AppleIcon() {
  return new ImageResponse(<Mark size={180} />, size);
}
