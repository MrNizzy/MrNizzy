import type { CSSProperties } from 'react';
import SpotlightCard, { type SpotlightCardProps } from './reactbits/SpotlightCard';

export type SpotlightPanelProps = Omit<
  SpotlightCardProps,
  'theme' | 'proximity' | 'ambient' | 'grain'
>;

const panelStyle = {
  '--spotlight-card-surface': 'rgba(20,20,27,0.72)',
  '--spotlight-card-border': 'rgba(255,255,255,0.10)',
  '--spotlight-card-shadow': '0 24px 60px -34px rgba(0,0,0,0.9)',
} as CSSProperties;

export function SpotlightPanel({
  className = '',
  style,
  spotlightColor = '#f472b6',
  spotlightSize = 260,
  intensity = 0.13,
  borderGlow = 0.55,
  ...rest
}: SpotlightPanelProps) {
  return (
    <SpotlightCard
      theme="dark"
      spotlightColor={spotlightColor}
      spotlightSize={spotlightSize}
      intensity={intensity}
      borderGlow={borderGlow}
      proximity={0}
      ambient={false}
      grain={0}
      className={`backdrop-blur-xl${className ? ` ${className}` : ''}`}
      style={{ ...panelStyle, ...style }}
      {...rest}
    />
  );
}
