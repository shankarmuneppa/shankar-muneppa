const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
class particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 6 + 2;

        this.vx = Math.cos(this.angle) 
        * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.alpha = 1;
        this.color = hsl(${Math.random() * 360}, 100%, 60%);
        this.size = Math.random() * 3 + 1;

    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.04;
        this.alpha -= 0.012;
    }
    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );
        ctx.fill();
        ctx.globalAlpha = 1;

    }
}
function createFirework(x, y) {
    for (let i = 0; i < 100; i++) {
        particles.push(new particle(x, y));
    }
}
function celebrate() {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createFirework(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.7
            );
        }, i * 250);
    }
}
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }
    });
    requestAnimationFrame(animate);
}

// Automatic fireworks

setInterval(() => {
    createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.7
    );
}, 900);

animate();
