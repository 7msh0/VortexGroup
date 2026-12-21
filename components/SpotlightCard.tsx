import { type ElementType, type ReactNode } from 'react';

export default function SpotlightCard({
  children,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const Component = as;

  return (
    <Component className={className}>{children}</Component>
  );
}
