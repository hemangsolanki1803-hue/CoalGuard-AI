import React, { useEffect, useRef } from "react";
import createGlobe from "cobe";

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 1200 * 2,
      height: 1200 * 2,
      phi: 0,
      theta: 0.3,
      dark: 1, // Full dark mode
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.15, 0.15, 0.2], // Lighter zinc for visibility
      markerColor: [0.96, 0.62, 0.04], // Amber 500
      glowColor: [0.2, 0.2, 0.3],
      markers: [
        // Representing various major Indian mines
        { location: [23.79, 86.43], size: 0.08 }, // Jharia
        { location: [22.33, 82.72], size: 0.08 }, // Gevra
        { location: [23.63, 85.34], size: 0.08 }, // CCL Area
        { location: [21.14, 79.08], size: 0.05 }, // WCL Area
      ],
      // @ts-ignore - 'onRender' type is missing in cobe's TS declaration
      onRender: (state: any) => {
        state.phi = phi;
        phi += 0.005;
      },
    });

    return () => {
      globe.destroy();
    };
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center opacity-100 absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        style={{
          width: 1200,
          height: 1200,
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          aspectRatio: 1,
        }}
      />
    </div>
  );
}
