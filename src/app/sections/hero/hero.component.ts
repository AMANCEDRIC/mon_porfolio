import { Component, OnInit, signal, ElementRef, ViewChild, AfterViewInit, NgZone, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDownload } from '@lucide/angular';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideDownload],
  templateUrl: './hero.component.html'
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('particleCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  
  displayedName = signal('');
  displayedTitle = signal('');
  
  private fullName = 'Cédric AMAN';
  private fullTitle = '> Développeur Full Stack_';
  
  private ctx!: CanvasRenderingContext2D;
  private particles: any[] = [];
  private animationFrameId!: number;
  private resizeListener!: () => void;

  constructor(private ngZone: NgZone) {}

  ngOnInit() {
    // Start typing name after a short delay
    setTimeout(() => {
      this.typeWriter(this.fullName, this.displayedName, () => {
        // Then type title
        this.typeWriter(this.fullTitle, this.displayedTitle, null, 50);
      }, 100);
    }, 500);
  }

  private typeWriter(text: string, sig: any, callback: any, speed: number) {
    let i = 0;
    const interval = setInterval(() => {
      sig.update((v: string) => v + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        if (callback) callback();
      }
    }, speed);
  }

  ngAfterViewInit() {
    this.initParticles();
  }

  private initParticles() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    
    const setSize = () => {
      canvas.width = window.innerWidth;
      // Use offsetHeight of the parent section for exact dimensions if needed, or window height
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    setSize();
    
    this.resizeListener = () => setSize();
    window.addEventListener('resize', this.resizeListener);

    // Initialize particles (density based on screen width)
    const particleCount = window.innerWidth < 768 ? 30 : 70;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5, // Slow movement
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 1.5 + 0.5
      });
    }

    // Run animation outside Angular zone to avoid triggering change detection on every frame
    this.ngZone.runOutsideAngular(() => {
      const animate = () => {
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update & draw lines (connections)
        for (let i = 0; i < this.particles.length; i++) {
          for (let j = i + 1; j < this.particles.length; j++) {
            const dx = this.particles[i].x - this.particles[j].x;
            const dy = this.particles[i].y - this.particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            const maxDist = 120;
            if (dist < maxDist) {
              this.ctx.beginPath();
              // Electric green opacity based on distance
              const opacity = (1 - dist / maxDist) * 0.3;
              this.ctx.strokeStyle = `rgba(0, 255, 65, ${opacity})`; 
              this.ctx.lineWidth = 1;
              this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
              this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
              this.ctx.stroke();
            }
          }
        }

        // Move & draw particles
        this.particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;

          // Bounce off edges
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          this.ctx.fillStyle = 'rgba(0, 255, 65, 0.6)';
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
