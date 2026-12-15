import { forwardRef, type CSSProperties } from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'subtle' | 'bordered';
  blur?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  border?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<NonNullable<GlassCardProps['variant']>, CSSProperties> = {
  default: {
    background: 'rgba(255, 255, 255, 0.06)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  elevated: {
    background: 'rgba(255, 255, 255, 0.10)',
    borderColor: 'rgba(255, 255, 255, 0.20)',
    boxShadow: `
      0 4px 24px rgba(0, 0, 0, 0.4),
      0 0 0 1px rgba(255, 255, 255, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.05)
    `,
  },
  subtle: {
    background: 'rgba(255, 255, 255, 0.03)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  bordered: {
    background: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.03)',
  },
};

const blurStyles: Record<NonNullable<GlassCardProps['blur']>, CSSProperties> = {
  none: {},
  sm: { backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' },
  md: { backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' },
  lg: { backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' },
  xl: { backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)' },
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      variant = 'default',
      blur = 'md',
      border = true,
      className = '',
      style,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyle: CSSProperties = {
      borderRadius: 'var(--r-card, 24px)',
      borderWidth: border ? '1px' : '0',
      borderStyle: 'solid',
      overflow: 'hidden',
      backdropFilter: 'var(--util-glass-blur, blur(16px))',
      WebkitBackdropFilter: 'var(--util-glass-blur, blur(16px))',
      background: 'var(--glass-bg)',
      borderColor: 'var(--glass-border)',
      ...variantStyles[variant],
      ...blurStyles[blur],
      ...style,
    };

    return (
      <div
        ref={ref}
        className={`relative ${className}`}
        style={baseStyle}
        {...props}
      >
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

export const GlassCardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div
      ref={ref}
      className={`px-6 py-4 border-b border-white/5 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
);
GlassCardHeader.displayName = 'GlassCardHeader';

export const GlassCardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`px-6 py-4 ${className}`} {...props}>
      {children}
    </div>
  )
);
GlassCardContent.displayName = 'GlassCardContent';

export const GlassCardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div
      ref={ref}
      className={`px-6 py-4 border-t border-white/5 flex items-center gap-3 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
);
GlassCardFooter.displayName = 'GlassCardFooter';