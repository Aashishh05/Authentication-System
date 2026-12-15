import { IconBuilder, IconChat, IconDashboard, IconPlug, IconShield, IconWorkflow } from './Icons';

export const iconMap = {
  chat: IconChat,
  builder: IconBuilder,
  workflow: IconWorkflow,
  plug: IconPlug,
  dashboard: IconDashboard,
  shield: IconShield,
} as const;

export type IconName = keyof typeof iconMap;
