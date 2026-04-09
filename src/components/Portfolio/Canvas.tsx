import { useRef, useEffect } from "react";

const ParticleCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    const particles: {
      x: number;
      y: number;
      radius: number;
      dx: number;
      dy: number;
      opacity: number;
    }[] = [];

    const particleCount = 150;
    for (let i = 0; i < particleCount; i++){
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        opacity: 1,
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.shadowColor = "white";
        ctx.shadowBlur = 2;
        ctx.fillStyle = "white";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        const r = p.radius;
        if (p.x - r < 0 || p.x + r > canvas.width) p.dx = -p.dx;
        if (p.y - r < 0 || p.y + r > canvas.height) p.dy = -p.dy;
      }
      requestAnimationFrame(drawParticles);
    };

    drawParticles();

    // ✅ Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="canvas" />;
};

export default ParticleCanvas;
