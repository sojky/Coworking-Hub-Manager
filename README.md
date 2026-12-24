# Coworking Hub Manager

Projekat iz predmeta Programiranje internet aplikacija (ETF Beograd): veb aplikacija za pronalaženje i rezervisanje coworking prostora i upravljanje njima.

## Funkcionalnosti

Aplikacija ima tri uloge. Novi nalog čeka odobrenje administratora.

- **Član:** pretraga prostora, detalji i kalendar zauzetosti, rezervacije, ocene i komentari, uređivanje profila.
- **Menadžer:** dodavanje prostora (open space, kancelarije, sale za sastanke), pregled i potvrda rezervacija, evidentiranje nedolazaka, kalendar, izveštaji.
- **Administrator:** upravljanje korisnicima, odobravanje prostora, statistika.

Posle određenog broja nedolazaka (penala), koji se podešava po prostoru, član više ne može da rezerviše taj prostor.

## Tehnologije

| Deo | Tehnologije |
|---|---|
| Frontend | Angular 20, Chart.js, jsPDF |
| Backend | Node.js, Express 5, TypeScript, Mongoose, JWT, bcrypt, Multer |
| Baza | MongoDB |

## Struktura

```
backend_Node/backend_Node/   REST API (port 4000)
frontend/frontend/           Angular aplikacija
package.json                 zavisnost za otpremanje slika (Multer)
```

## Pokretanje

Potrebni su Node.js (20.19 ili noviji) i MongoDB na `127.0.0.1:27017`.

Zavisnosti (iz korena repozitorijuma):

```bash
npm install
npm install --prefix backend_Node/backend_Node
npm install --prefix frontend/frontend
```

Backend:

```bash
cd backend_Node/backend_Node
npm run build
npm start
```

Frontend (u drugom terminalu):

```bash
cd frontend/frontend
npm start
```

Aplikacija je na `http://localhost:4200`.

## Baza i prvi administrator

Baza se zove `coworkinghub` i na početku je prazna. Kolekcije su `korisnici`, `prostori`, `rezervacije`, `recenzije` i `penali`.

Prvog administratora treba dodati ručno: u kolekciji `korisnici` registrovanom nalogu postaviti `role: "admin"` i `status: "active"`. Administrator se prijavljuje na `/loginAdmin`.

## Podešavanja

`JWT_SECRET` se čita iz promenljive okruženja. Ako nije postavljena, koristi se podrazumevana razvojna vrednost, pa je pre bilo kakve javne upotrebe treba postaviti.
