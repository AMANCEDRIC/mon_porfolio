import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { LucideMail, LucideMessageCircle, LucideSend } from '@lucide/angular';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, LucideMail, LucideMessageCircle, LucideSend, AnimateOnScrollDirective],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';
  
  // URL Formspree connectée au compte de Cédric
  private formspreeUrl = 'https://formspree.io/f/xdenzakq';
  private http = inject(HttpClient);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      
      this.http.post(this.formspreeUrl, this.contactForm.value).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.successMessage = 'Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.';
          this.contactForm.reset();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 5000);
        },
        error: () => {
          this.isSubmitting = false;
          this.errorMessage = 'Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer ou me contacter par email.';
        }
      });
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
