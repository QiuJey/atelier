import React from 'react';
import Svg, { Rect, Circle, Line, Path } from 'react-native-svg';
import { C } from '../constants/theme';

interface IconProps { active?: boolean; size?: number; }

const activeColor = C.accent;
const inactiveColor = C.muted;

export function HomeIcon({ active, size = 22 }: IconProps) {
  const color = active ? activeColor : inactiveColor;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="7.5" height="7.5" rx="0.5" fill={color} />
      <Rect x="13.5" y="3" width="7.5" height="7.5" rx="0.5" fill={color} />
      <Rect x="3" y="13.5" width="7.5" height="7.5" rx="0.5" fill={color} />
      <Rect x="13.5" y="13.5" width="7.5" height="7.5" rx="0.5" fill={color} />
    </Svg>
  );
}

export function ExploreIcon({ active, size = 22 }: IconProps) {
  const color = active ? activeColor : inactiveColor;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.2" />
      <Circle cx="12" cy="12" r="1.5" fill={color} />
      <Line x1="12" y1="3" x2="12" y2="6" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <Line x1="12" y1="18" x2="12" y2="21" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <Line x1="3" y1="12" x2="6" y2="12" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <Line x1="18" y1="12" x2="21" y2="12" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </Svg>
  );
}

export function SavedIcon({ active, size = 22 }: IconProps) {
  const color = active ? activeColor : inactiveColor;
  const fill = active ? activeColor : 'none';
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M5 3H19V21L12 16L5 21V3Z" fill={fill} stroke={color} strokeWidth={active ? 1 : 1.2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ProfileIcon({ active, size = 22 }: IconProps) {
  const color = active ? activeColor : inactiveColor;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.2" />
      <Path d="M4 20C4 17 7.6 14 12 14C16.4 14 20 17 20 20" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </Svg>
  );
}

export function ChevronRight({ color = C.muted, size = 7 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size * 12 / 7} viewBox="0 0 7 12" fill="none">
      <Path d="M1 1L6 6L1 11" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ArrowLeft({ color = C.white, size = 18 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <Path d="M11.5 4L7 9L11.5 14" stroke={color} strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="miter" />
    </Svg>
  );
}

export function ArrowRight({ color = C.accent, size = 18 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <Path d="M4.5 9H13.5" stroke={color} strokeWidth="1" strokeLinecap="square" />
      <Path d="M9.5 5L13.5 9L9.5 13" stroke={color} strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter" />
    </Svg>
  );
}

export function SearchIcon({ size = 16, color = C.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="10.5" cy="10.5" r="6.5" stroke={color} strokeWidth="1.2" />
      <Line x1="15.5" y1="15.5" x2="21" y2="21" stroke={color} strokeWidth="1.2" strokeLinecap="square" />
    </Svg>
  );
}

export function BookmarkIcon({ filled = false, size = 18, color = C.accent }: { filled?: boolean; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size * 22 / 18} viewBox="0 0 18 22" fill="none">
      <Path d="M2 2H16V20L9 15L2 20V2Z" fill={filled ? color : 'none'} stroke={color} strokeWidth="1" />
    </Svg>
  );
}