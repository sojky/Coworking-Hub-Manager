import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { UserService } from '../../../services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-password-reset-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './password-reset-component.html',
  styleUrl: './password-reset-component.css',
})
export class PasswordResetComponent implements OnInit, OnDestroy {
  newPassword     = '';
  confirmPassword = '';
  token           = '';
  errorMessage    = '';

  remainingSeconds = 0;
  timerDisplay     = '--:--';
  expired          = false;

  private timerId: any;
  private route       = inject(ActivatedRoute);
  private router      = inject(Router);
  private userService = inject(UserService);

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get('token') || '';

    this.userService.getResetExpiry(this.token).subscribe(res => {
      const expiresAt = new Date(res.resetPasswordExpires).getTime();
      const now       = Date.now();
      const diff      = Math.floor((expiresAt - now) / 1000);

      if (diff <= 0) {
        this.expired     = true;
        this.timerDisplay = '00:00';
        return;
      }

      this.remainingSeconds = diff;
      this.startCountdown();
    });
  }

  ngOnDestroy(): void {
    this.stopCountdown();
  }

  private startCountdown(): void {
    this.updateTimerDisplay();
    this.timerId = setInterval(() => {
      if (this.remainingSeconds <= 0) {
        this.expired = true;
        this.timerDisplay = '00:00';
        this.stopCountdown();
        return;
      }
      this.remainingSeconds -= 1;
      this.updateTimerDisplay();
    }, 1000);
  }

  private stopCountdown(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private updateTimerDisplay(): void {
    const minutes = Math.floor(this.remainingSeconds / 60);
    const seconds = this.remainingSeconds % 60;
    this.timerDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  submitNewPassword(): void {
    this.errorMessage = '';

    if (this.expired) {
      this.errorMessage = 'Link za reset lozinke je istekao. Zatražite novi link.';
      return;
    }

    if (!this.newPassword || !this.confirmPassword) {
      this.errorMessage = 'Morate popuniti oba polja.';
      return;
    }

    const pwdRegex = /^[A-Za-z](?=.*[0-9])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{7,11}$/;
    if (!pwdRegex.test(this.newPassword)) {
      this.errorMessage = 'Lozinka mora imati 8–12 karaktera, počinjati slovom i sadržati veliko slovo, cifru i specijalni karakter.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Lozinke se ne poklapaju.';
      return;
    }

    this.userService.confirmReset(this.token, this.newPassword).subscribe(res => {
      this.router.navigate(['/login']);
    });
  }

  goBack(): void {
    this.router.navigate(['/login']);
  }
}