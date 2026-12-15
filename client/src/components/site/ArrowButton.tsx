import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'invert-dark' | 'invert-light';
  className?: string;
  onClick?: () => void;
};

export const ArrowButton = ({ href, children, variant = 'primary', className, onClick }: Props) => {
  const cls = ['btn', `btn-${variant}`, className].filter(Boolean).join(' ');
  const content = (
    <>
      <span>{children}</span>
      <span className="btn-arrow" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </span>
    </>
  );
  const isExternal = href.startsWith('mailto:') || href.startsWith('http');
  if (isExternal) return <a className={cls} href={href} onClick={onClick}>{content}</a>;
  if (href.includes('#')) return <a className={cls} href={href} onClick={onClick}>{content}</a>;
  return <Link className={cls} to={href} onClick={onClick}>{content}</Link>;
};
