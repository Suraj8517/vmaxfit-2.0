import { useEffect, useRef, useState } from "react";

// [horizontal position (0 = left, 1 = right), height of that stretch in px]
const PATH = [
  [0.9, 600], [0.12, 950], [0.38, 450], [0.04, 550], [0.95, 700],
  [0.72, 400], [0.9, 600], [0.18, 420], [0.62, 1000], [0.08, 650],
];

const LINES = [
  { skip: 0, mirror: false, width: 28, opacity: 1 },
  { skip: 3, mirror: true, width: 14, opacity: 0.8 },
  
];

function buildPath({ skip, mirror }, { w, h, end }) {
  let y = -200;
  let x = w / 2;
  let d = `M ${x} ${y}`;
  const limit = end ? end.y - 800 : h;

  for (let i = 0; y < limit; i++) {
    const [position, height] = PATH[(i + skip) % PATH.length];
    const nextX = w * (mirror ? 1 - position : position);
    const step = end ? Math.max(Math.min(height, limit - y), 250) : height;
    d += ` C ${x} ${y + step * 0.55}, ${nextX} ${y + step * 0.45}, ${nextX} ${y + step}`;
    x = nextX;
    y += step;
  }

  if (end) {
    // All lines meet close to the dot. Smaller MEET values keep them apart longer.
    const MEET_X = 180; // px to the right of the dot
    const MEET_Y = 380; // px above the dot
    const meetX = end.x + MEET_X;
    const meetY = end.y - MEET_Y;
    d += ` C ${x} ${y + (meetY - y) * 0.55}, ${meetX} ${meetY - 120}, ${meetX} ${meetY}`;
    // Short shared curve into the dot
    d += ` C ${meetX} ${meetY + 60}, ${end.x + MEET_X * 0.5} ${end.y}, ${end.x} ${end.y}`;
  }
  return d;
}

export default function ScrollLine({ children }) {
  const box = useRef(null);
  const paths = useRef([]);
  const stop = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0, end: null });

  // Measure the page and find where the lines should stop
  useEffect(() => {
    const measure = () => {
      const area = box.current.getBoundingClientRect();
      const mark = box.current.querySelector("[data-line-end]");
      const dot = mark?.getBoundingClientRect();
      setSize({
        w: area.width,
        h: area.height,
        end: dot
          ? { x: dot.left - area.left + dot.width / 2, y: dot.top - area.top + dot.height / 2 }
          : null,
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box.current);
    document.fonts.ready.then(measure); // the heading moves when the font loads
    return () => observer.disconnect();
  }, []);

  const { end } = size;
  const mobile = size.w < 768;
  const shapes = LINES.map((config) => buildPath(config, size));
  const key = shapes.join();

  useEffect(() => {
    const lengths = LINES.map((_, i) => paths.current[i].getTotalLength());

    const draw = () => {
      const target = window.innerHeight * 0.75 - box.current.getBoundingClientRect().top;
      // After the tips reach the dot, pull the tails in behind them
      const extra = end ? target - end.y : 0;
      const p = Math.min(Math.max(extra / (window.innerHeight * 0.4), 0), 1);
      let arrived = true;

      LINES.forEach(({ width }, index) => {
        const line = paths.current[index];
        const total = lengths[index];
        let low = 0;
        let high = total;
        for (let i = 0; i < 20; i++) {
          const mid = (low + high) / 2;
          if (line.getPointAtLength(mid).y < target) low = mid;
          else high = mid;
        }
        if (total - low >= 2) arrived = false;

        const tail = p > 0 ? Math.max(total - window.innerHeight * 1.6 * (1 - p), 0) : 0;
        line.style.strokeDasharray = `${Math.max(low - tail, 0)} ${total}`;
        line.style.strokeDashoffset = -tail;
        // Thin near the dot so each line fits inside it
      const thin = Math.min(width, mobile ? 8 : 14);
        line.style.strokeWidth = end
          ? thin + (width - thin) * Math.min((total - low) / 600, 1)
          : width;
        line.style.visibility = p === 1 ? "hidden" : "visible";
      });

      // Pop the dot in once all lines reach the end
      if (stop.current) stop.current.style.transform = arrived ? "scale(1)" : "scale(0)";
    };

    draw();
    // capture: true also catches scrolling inside a wrapper element
    window.addEventListener("scroll", draw, { capture: true, passive: true });
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("scroll", draw, { capture: true });
      window.removeEventListener("resize", draw);
    };
  }, [key]);

  return (
    <div ref={box} className="relative isolate overflow-hidden bg-white">
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
        {LINES.map(({ width, opacity }, i) => (
          <path
            key={i}
            ref={(node) => (paths.current[i] = node)}
            d={shapes[i]}
            className="fill-none stroke-gray-200"
            strokeWidth={width}
            strokeOpacity={opacity}
            strokeLinecap="round"
          />
        ))}
        {end && (
          <circle
            ref={stop}
            cx={end.x}
            cy={end.y}
            r={mobile ? 5 : 9}
            className="fill-gray-400 transition-transform duration-300 [transform-box:fill-box] [transform-origin:center]"
          />
        )}
      </svg>
      {children}
    </div>
  );
}