import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucidePenTool, LucideCheckCircle } from '@lucide/angular';

@Component({
  selector: 'app-digisign',
  standalone: true,
  imports: [RouterLink, LucideArrowLeft, LucidePenTool, LucideCheckCircle],
  templateUrl: './digisign.component.html'
})
export class DigisignComponent {}
