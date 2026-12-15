type IconProps = { size?: number };

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const IconChat = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 9h8M8 13h5" stroke="#FF8A5C"/></svg>
);
export const IconBuilder = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6h4M17 10v4" stroke="#FF8A5C"/></svg>
);
export const IconWorkflow = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.5 6H12a2 2 0 012 2v2a2 2 0 002 2h.5M8.5 18H12a2 2 0 002-2v-2a2 2 0 012-2h.5" stroke="#FF8A5C"/></svg>
);
export const IconPlug = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true"><path d="M9 3v4M15 3v4M8 7h8v3a4 4 0 01-8 0V7z"/><path d="M12 14v7" stroke="#FF8A5C"/></svg>
);
export const IconDashboard = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="12" width="8" height="9" rx="1"/><rect x="3" y="15" width="8" height="6" rx="1" stroke="#FF8A5C"/></svg>
);
export const IconShield = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="m9 12 2 2 4-5" stroke="#FF8A5C"/></svg>
);

export type IconName = 'chat' | 'builder' | 'workflow' | 'plug' | 'dashboard' | 'shield';