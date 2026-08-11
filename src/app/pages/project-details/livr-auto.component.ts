import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucidePackage, LucideCheckCircle } from '@lucide/angular';

@Component({
  selector: 'app-livr-auto',
  standalone: true,
  imports: [RouterLink, LucideArrowLeft, LucidePackage, LucideCheckCircle],
  templateUrl: './livr-auto.component.html'
})
export class LivrAutoComponent {}
