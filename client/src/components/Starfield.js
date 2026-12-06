import { useEffect, useState } from 'react';
import './Starfield.css';

const STARFIELD_WIDTH = 2000;

function Starfield() {
  const [horizontalScale, setHorizontalScale] = useState(
    () => Math.max(1, window.innerWidth / STARFIELD_WIDTH)
  );

  useEffect(() => {
    const updateHorizontalScale = () => {
      setHorizontalScale(Math.max(1, window.innerWidth / STARFIELD_WIDTH));
    };

    window.addEventListener('resize', updateHorizontalScale);
    return () => window.removeEventListener('resize', updateHorizontalScale);
  }, []);

  return (
    <div
      className="starfield"
      aria-hidden="true"
      style={{ '--starfield-scale-x': horizontalScale }}
    >
      <div className="starfield-layer starfield-layer-distant" />
      <div className="starfield-layer starfield-layer-near" />
      <div className="starfield-layer starfield-layer-mid" />
      <div className="starfield-layer starfield-layer-slow" />
    </div>
  );
}

export default Starfield;
