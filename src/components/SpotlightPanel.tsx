import type { CSSProperties } from 'react';
import { useTheme } from '../theme/ThemeContext';
import SpotlightCard, { type SpotlightCardProps } from './reactbits/SpotlightCard';

export type SpotlightPanelProps = Omit<
  SpotlightCardProps,
  'theme' | 'proximity' | 'ambient' | 'grain'
>;

const panelStyle = {
  '--spotlight-card-surface': 'var(--ds-spotlight-surface)',
  '--spotlight-card-border': 'var(--ds-spotlight-border)',
  '--spotlight-card-shadow': 'var(--ds-shadow-float)',
} as CSSProperties;

export function SpotlightPanel({
  className = '',
  style,
  spotlightColor = 'var(--ds-accent)',
  spotlightSize = 260,
  intensity = 0.13,
  borderGlow = 0.55,
  ...rest
}: SpotlightPanelProps) {
  const { resolved } = useTheme();

  return (
    <SpotlightCard
      theme={resolved}
      spotlightColor={spotlightColor}
      spotlightSize={spotlightSize}
      intensity={intensity}
      borderGlow={borderGlow}
      proximity={0}
      ambient={false}
      grain={0}
      className={`spotlight-panel${className ? ` ${className}` : ''}`}
      style={{ ...panelStyle, ...style }}
      {...rest}
    />
  );
}
