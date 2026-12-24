import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../services/user-service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration-component',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './registration-component.html',
  styleUrl: './registration-component.css',
})
export class RegistrationComponent {

  username       = '';
  password       = '';
  firstName      = '';
  lastName       = '';
  email          = '';
  phone          = '';
  role           = 'member';
  companyName    = '';
  companyAddress = '';
  maticniBroj    = '';
  pib            = '';

  selectedFile: File | null = null;
  selectedFileName = '';

  errorMessage = '';
  isLoading    = false;

  service = inject(UserService);
  auth    = inject(AuthService);
  router  = inject(Router);

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile     = file;
      this.selectedFileName = file.name;
      this.errorMessage     = '';
    }
  }

  async register(): Promise<void> {
    this.errorMessage = '';

    if (!this.username || !this.password || !this.firstName || !this.lastName || !this.email) {
      this.errorMessage = 'Molimo popunite sve obavezne podatke.';
      return;
    }

    const pwdRegex = /^[A-Za-z](?=.*[0-9])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{7,11}$/;
    if (!pwdRegex.test(this.password)) {
      this.errorMessage = 'Lozinka mora imati 8–12 karaktera, počinjati slovom i sadržati veliko slovo, cifru i specijalni karakter.';
      return;
    }

    if (this.selectedFile) {
      const valid = await this.validateProfileImage(this.selectedFile);
      if (!valid) return;
    }

    if (this.role === 'manager') {
      if (!this.validateCompanyFields()) return;

      this.isLoading = true;

      this.service.checkCompany(this.maticniBroj).subscribe(res => {
        if (res.company) {
          const { name, address, pib } = res.company;
          if (name !== this.companyName || address !== this.companyAddress || pib !== this.pib) {
            this.errorMessage = 'Matični broj je već registrovan za drugu firmu.';
            this.isLoading = false;
            return;
          }
        }

        if (res.exists && (res.managersCount ?? 0) >= 2) {
          this.errorMessage = 'Neuspešna registracija! Ova firma već ima dva menadžera.';
          this.isLoading = false;
          return;
        }

        this.performRegistration();
      });

      return;
    }

    this.isLoading = true;
    this.performRegistration();
  }

  private performRegistration(): void {
    const formData = new FormData();
    formData.append('username',  this.username);
    formData.append('password',  this.password);
    formData.append('firstName', this.firstName);
    formData.append('lastName',  this.lastName);
    formData.append('email',     this.email);
    formData.append('phone',     this.phone);
    formData.append('role',      this.role);

    if (this.selectedFile) {
      formData.append('profileImage', this.selectedFile);
    }

    if (this.role === 'manager') {
      formData.append('companyName',    this.companyName);
      formData.append('companyAddress', this.companyAddress);
      formData.append('maticniBroj',    this.maticniBroj);
      formData.append('pib',            this.pib);
    }

    this.service.register(formData as any).subscribe(response => {
      if (response.token) {
        this.auth.setToken(response.token);
        this.auth.setCurrentUser(response.user);
      }
      this.router.navigate(['/login']);
    });
  }

  private validateCompanyFields(): boolean {
    if (!this.companyName || !this.companyAddress || !this.maticniBroj || !this.pib) {
      this.errorMessage = 'Popunite sve podatke o firmi.';
      return false;
    }
    if (!/^[0-9]{8}$/.test(this.maticniBroj.trim())) {
      this.errorMessage = 'Matični broj mora imati tačno 8 cifara.';
      return false;
    }
    if (!/^[1-9][0-9]{8}$/.test(this.pib.trim())) {
      this.errorMessage = 'PIB mora imati 9 cifara i ne sme počinjati cifrom 0.';
      return false;
    }
    return true;
  }

  private validateProfileImage(file: File): Promise<boolean> {
    return new Promise((resolve) => {
      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        this.errorMessage = 'Profilna slika mora biti JPG ili PNG format.';
        this.selectedFile = null;
        this.selectedFileName = '';
        return resolve(false);
      }
      if (file.size > 2 * 1024 * 1024) {
        this.errorMessage = 'Profilna slika ne sme biti veća od 2MB.';
        this.selectedFile = null;
        this.selectedFileName = '';
        return resolve(false);
      }
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth < 100 || img.naturalHeight < 100) {
          this.errorMessage = 'Profilna slika mora biti najmanje 100×100 piksela.';
          this.selectedFile = null;
          this.selectedFileName = '';
          URL.revokeObjectURL(img.src);
          return resolve(false);
        }
        if (img.naturalWidth > 300 || img.naturalHeight > 300) {
          this.errorMessage = 'Profilna slika ne sme biti veća od 300×300 piksela.';
          this.selectedFile = null;
          this.selectedFileName = '';
          URL.revokeObjectURL(img.src);
          return resolve(false);
        }
        URL.revokeObjectURL(img.src);
        resolve(true);
      };
      img.onerror = () => {
        this.errorMessage = 'Neuspešno učitavanje slike. Probajte drugi fajl.';
        this.selectedFile = null;
        this.selectedFileName = '';
        resolve(false);
      };
      img.src = URL.createObjectURL(file);
    });
  }
}