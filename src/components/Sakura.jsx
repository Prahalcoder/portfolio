import { useEffect, useRef, memo } from 'react';

const Sakura = memo(() => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Configuration
        const SAKURA_COUNT = 60; // Smooth 60 canvas shapes
        const MOUSE_REPEL_RADIUS = 180;
        const DEFAULT_COLORS = ['#ffb7c5', '#ff9eb5', '#ff84a6', '#ffc1d1'];

        // Extract theme or use default if needed (theming might alter colors)
        let petals = [];
        let mouseX = -1000;
        let mouseY = -1000;
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            // Handle retina displays
            canvas.width = width * window.devicePixelRatio;
            canvas.height = height * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
            // Re-create petals to spread them evenly if needed
        };

        const createPetals = () => {
            petals = Array.from({ length: SAKURA_COUNT }).map(() => ({
                x: Math.random() * width,
                y: Math.random() * height - height,
                size: Math.random() * 6 + 4,
                speedY: Math.random() * 1.5 + 0.5,
                speedX: Math.random() * 1.5 - 0.75,
                angle: Math.random() * Math.PI * 2,
                spinAngle: Math.random() * Math.PI * 2,
                spinSpeed: Math.random() * 0.05 - 0.025,
                swaySpeed: Math.random() * 0.03 + 0.01,
                swayOffset: Math.random() * Math.PI * 2,
                color: DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)],
                opacity: Math.random() * 0.6 + 0.2
            }));
        };

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        const handleMouseLeave = () => {
            mouseX = -1000;
            mouseY = -1000;
        };

        // Initialize
        resize();
        createPetals();

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        const drawPetal = (p) => {
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);

            // 3D effect by squishing the petal (sin of spin angle)
            const squish = Math.abs(Math.sin(p.spinAngle));
            ctx.scale(Math.max(squish, 0.1), 1);

            // Artistic Sakura Petal Shape
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(p.size, -p.size, p.size * 1.5, p.size * 0.8, 0, p.size * 1.2);
            ctx.bezierCurveTo(-p.size * 1.5, p.size * 0.8, -p.size, -p.size, 0, 0);

            // Subtle inner gradient
            const grd = ctx.createLinearGradient(0, -p.size, 0, p.size);
            grd.addColorStop(0, p.color);
            grd.addColorStop(1, '#ffffff33'); // slight white tint

            ctx.fillStyle = grd;
            ctx.fill();

            // Drop shadow for depth (optional, can be expensive, keeping it light)
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 2;
            ctx.fill();

            ctx.restore();
        };

        const update = () => {
            ctx.clearRect(0, 0, width, height);
            const time = Date.now() / 1000;

            petals.forEach(p => {
                p.y += p.speedY;
                // Add natural sway
                p.x += p.speedX + Math.sin(time * p.swaySpeed * 10 + p.swayOffset) * 0.8;
                p.angle += p.spinSpeed;
                p.spinAngle += 0.03;

                // Physics: Mouse Reaction
                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < MOUSE_REPEL_RADIUS) {
                    const force = (MOUSE_REPEL_RADIUS - distance) / MOUSE_REPEL_RADIUS;
                    // Push away from mouse
                    p.x -= dx * force * 0.08;
                    p.y -= dy * force * 0.08;
                    // Add some spin chaos
                    p.spinAngle += force * 0.1;
                    p.angle += force * 0.05;
                }

                // Wrap around edges
                if (p.y > height + p.size * 2) {
                    p.y = -p.size * 2;
                    p.x = Math.random() * width;
                }
                if (p.x > width + p.size * 2) {
                    p.x = -p.size * 2;
                } else if (p.x < -p.size * 2) {
                    p.x = width + p.size * 2;
                }

                drawPetal(p);
            });

            animationFrameId = requestAnimationFrame(update);
        };

        update();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="sakura-container"
            aria-hidden="true"
            style={{
                position: 'fixed',
                top: 0, left: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: 1, // Above Washi paper texture, below content
                filter: 'blur(0.5px)'
            }}
        />
    );
});

export default Sakura;
