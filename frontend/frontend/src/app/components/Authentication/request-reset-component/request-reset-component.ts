import { Component, inject } from '@angular/core';
import { UserService } from '../../../services/user-service';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-reset-component',
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './request-reset-component.html',
  styleUrl: './request-reset-component.css',
})
export class RequestResetComponent {
  identifier    = '';
  generatedLink = '';
  errorMessage  = '';
  successMessage = '';
  isLoading     = false;

  service = inject(UserService);
  router = inject(Router);

requestReset(): void {
  this.errorMessage  = '';
  this.successMessage = '';

  if (this.identifier == '') {
    this.errorMessage = 'Polje ne sme biti prazno.';
    return;
  }

  this.isLoading = true;

  this.service.requestReset(this.identifier).subscribe(
    (res) => {
      this.generatedLink  = res.resetLink;
      this.successMessage = 'Link za resetovanje je generisan!';
      this.identifier     = '';
      this.isLoading      = false;
    },
    (err) => {
      this.isLoading = false;
      if (err.status === 404) {
        this.errorMessage = 'Korisnik sa unetim korisničkim imenom ili email adresom ne postoji.';
      } else {
        this.errorMessage = err.error?.error ?? 'Došlo je do greške. Pokušajte ponovo.';
      }
    }
  );
}

  goBack(): void {
    this.router.navigate(['/login']);
  }
}