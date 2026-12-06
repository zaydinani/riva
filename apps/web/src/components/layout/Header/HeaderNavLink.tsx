'use client';

import type { ReactNode } from 'react';
import { isCurrentPath } from '@/config/navigation';
import { Link, usePathname } from '@/i18n/navigation';

type HeaderNavLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/** Header and menu link that marks itself `aria-current="page"` on its own page. */
export function HeaderNavLink({ href, className, children, onClick }: HeaderNavLinkProps) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      className={className}
      aria-current={isCurrentPath(href, pathname) ? 'page' : undefined}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
