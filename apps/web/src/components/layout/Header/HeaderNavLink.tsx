'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, type ReactNode } from 'react';
import { isCurrentPath } from '@/config/navigation';
import { Link, usePathname } from '@/i18n/navigation';

type HeaderNavLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/** The link, marked `aria-current="page"` when it is the page shown. */
function NavLink({
  current,
  href,
  className,
  children,
  onClick,
}: HeaderNavLinkProps & { current: boolean }) {
  return (
    <Link
      href={href}
      className={className}
      aria-current={current ? 'page' : undefined}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

/** Reads the address (path and query: Buy, Rent and Short stays differ only by `?mode=`). */
function CurrentNavLink(props: HeaderNavLinkProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return <NavLink {...props} current={isCurrentPath(props.href, pathname, searchParams)} />;
}

/**
 * Header and menu link that marks itself `aria-current="page"` on its own page. Reading the
 * query needs a Suspense boundary; while it waits the link shows unmarked.
 */
export function HeaderNavLink(props: HeaderNavLinkProps) {
  return (
    <Suspense fallback={<NavLink {...props} current={false} />}>
      <CurrentNavLink {...props} />
    </Suspense>
  );
}
