/**
 * Stand-in for `next/font/google` in unit tests: the real loaders only run inside the Next.js
 * compiler. Each loader returns a predictable class name built from its `variable` option.
 */
type LoaderOptions = { variable?: string };

function loader(options: LoaderOptions) {
  const name = options.variable ?? '--font';
  return { className: `${name}-class`, variable: `${name}-class`, style: { fontFamily: name } };
}

export const Newsreader = loader;
export const Manrope = loader;
export const Noto_Naskh_Arabic = loader;
export const Noto_Sans_Arabic = loader;
