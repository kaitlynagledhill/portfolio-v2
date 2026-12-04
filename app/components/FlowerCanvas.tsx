"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import RococoFlowers from "./RococoFlowers";

type FlowerCanvasProps = {
  /** Stop rendering (e.g. while a modal covers the page). The last frame stays visible. */
  paused?: boolean;
};

export default function FlowerCanvas({ paused = false }: FlowerCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Only render frames while the canvas is on screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRender = inView && !paused;

  return (
    <div className="flower-canvas" ref={containerRef}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={shouldRender ? "always" : "never"}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <directionalLight position={[-3, 1, -2]} intensity={1} />

        <Suspense fallback={null}>
          <RococoFlowers />
        </Suspense>
      </Canvas>
    </div>
  );
}