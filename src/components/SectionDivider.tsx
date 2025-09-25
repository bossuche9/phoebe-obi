interface SectionDividerProps {
  type: 'wave' | 'angle' | 'curve';
  position?: 'top' | 'bottom';
  height?: string;
  color: string;
  flip?: boolean;
  opacity?: number;
}

const SectionDivider = ({ 
  type, 
  position = 'bottom', 
  height = '80px', 
  color, 
  flip = false, 
  opacity = 1.0 
}: SectionDividerProps) => {
  const getPath = () => {
    switch (type) {
      case 'wave':
        return flip 
          ? "M0,20 C150,60 350,0 500,40 C650,80 850,20 1000,60 L1000,0 L0,0 Z"
          : "M0,40 C150,0 350,80 500,40 C650,0 850,80 1000,20 L1000,80 L0,80 Z";
      case 'angle':
        return flip 
          ? "M0,80 L500,0 L1000,80 L1000,0 L0,0 Z"
          : "M0,0 L500,80 L1000,0 L1000,80 L0,80 Z";
      case 'curve':
        return flip 
          ? "M0,80 Q500,0 1000,80 L1000,0 L0,0 Z"
          : "M0,0 Q500,80 1000,0 L1000,80 L0,80 Z";
      default:
        return "M0,0 L1000,0 L1000,80 L0,80 Z";
    }
  };

  const transformStyle = position === 'top' ? 'scaleY(-1)' : 'none';

  return (
    <div 
      className={`w-full relative ${position === 'top' ? 'order-first' : 'order-last'}`}
      style={{ height }}
    >
      <svg
        viewBox="0 0 1000 80"
        className="absolute inset-0 w-full h-full"
        style={{ transform: transformStyle }}
        preserveAspectRatio="none"
      >
        <path
          d={getPath()}
          fill={color}
          opacity={opacity}
        />
      </svg>
    </div>
  );
};

export default SectionDivider;