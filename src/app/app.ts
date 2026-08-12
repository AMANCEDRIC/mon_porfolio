import { Component, signal, ElementRef, ViewChild, AfterViewInit, NgZone, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('globalParticles', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  
  protected readonly title = signal('cedric-aman-portfolio');
  
  private ctx!: CanvasRenderingContext2D;
  private particles: any[] = [];
  private animationFrameId!: number;
  private resizeListener!: () => void;

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit() {
    this.initParticles();
  }

  private initParticles() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    
    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    
    this.resizeListener = () => setSize();
    window.addEventListener('resize', this.resizeListener);

    // More particles for global background, but keep it performant
    const particleCount = window.innerWidth < 768 ? 40 : 100;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1 // Slightly larger
      });
    }

    this.ngZone.runOutsideAngular(() => {
      const animate = () => {
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < this.particles.length; i++) {
          for (let j = i + 1; j < this.particles.length; j++) {
            const dx = this.particles[i].x - this.particles[j].x;
            const dy = this.particles[i].y - this.particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            // Increased connection distance for more visibility
            const maxDist = 150; 
            if (dist < maxDist) {
              this.ctx.beginPath();
              // Increased opacity for more visibility
              const opacity = (1 - dist / maxDist) * 0.45;
              this.ctx.strokeStyle = `rgba(0, 255, 65, ${opacity})`; 
              this.ctx.lineWidth = 1.5;
              this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
              this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
              this.ctx.stroke();
            }
          }
        }

        this.particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          this.ctx.fillStyle = 'rgba(0, 255, 65, 0.7)';
          this.ctx.fill();
        });

        this.animationFrameId = requestAnimationFrame(animate);
      };
      animate();
    });
  }

  ngOnDestroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }
}
