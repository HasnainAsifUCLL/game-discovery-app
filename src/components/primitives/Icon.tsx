import Svg, { Circle, Line, Path, Polygon } from 'react-native-svg';
import { useColors } from '../../hooks/useColors';

export type IconName = 'compass' | 'gamepad' | 'sliders' | 'user';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

function Shapes({ name }: { name: IconName }) {
  switch (name) {
    case 'compass':
      return (
        <>
          <Circle cx={12} cy={12} r={10} />
          <Polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </>
      );
    case 'gamepad':
      return (
        <>
          <Line x1={6} x2={10} y1={11} y2={11} />
          <Line x1={8} x2={8} y1={9} y2={13} />
          <Line x1={15} x2={15.01} y1={12} y2={12} />
          <Line x1={18} x2={18.01} y1={10} y2={10} />
          <Path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </>
      );
    case 'user':
      return (
        <>
          <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <Circle cx={12} cy={7} r={4} />
        </>
      );
    case 'sliders':
      return (
        <>
          <Path d="M20 7h-9" />
          <Path d="M14 17H5" />
          <Circle cx={17} cy={17} r={3} />
          <Circle cx={7} cy={7} r={3} />
        </>
      );
  }
}

export function Icon({ name, size = 24, color }: IconProps) {
  const colors = useColors();
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color ?? colors.ink}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Shapes name={name} />
    </Svg>
  );
}
