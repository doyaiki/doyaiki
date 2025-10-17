import { useEffect, useState } from 'react';

interface CustomCursorProps {
  mousePosition: { x: number; y: number };
}

export default function CustomCursor({ mousePosition }: CustomCursorProps) {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCursorPos(mousePosition);
    }, 80);

    return () => clearTimeout(timer);
  }, [mousePosition]);

  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      <div
        className="hidden md:block fixed w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.6 : 1})`,
          transition: 'transform 0.15s ease',
          boxShadow: '0 0 10px rgba(0, 255, 255, 0.8)'
        }}
      />
      <div
        className="hidden md:block fixed w-8 h-8 border border-cyan-400/40 rounded-full pointer-events-none z-[9998]"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 1.3 : 1})`,
          transition: 'transform 0.15s ease'
        }}
      />
    </>
  );
}
