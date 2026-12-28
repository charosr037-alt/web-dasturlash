
# Zarafshon kafe — 6-amaliy ish

## Loyiha haqida
MySQL ma'lumotlar bazasi va REST API asosida
yaratilgan kafe taomlari katalogi.

## Texnologiyalar
- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL
- GitHub Pages

## Ma'lumotlar bazasi
Baza nomi: zarafshon_kafe

Jadvallar:
1. kategoriyalar
2. taomlar

Bog'lanish: kategoriyalar (1) -> taomlar (N)

## Ishga tushirish

1. XAMPP orqali MySQL ni ishga tushiring.
2. phpMyAdmin orqali schema.sql ni bajaring.
3. seed.sql faylini bajaring.
4. Backend papkasiga kiring.
5. npm install buyrug'ini bajaring.
6. .env faylini sozlang.
7. npm start buyrug'ini bajaring.

## API endpointlar

| Metod | URL | Vazifasi |
|---|---|---|
| GET | /api/taomlar | Barcha taomlar |
| GET | /api/taomlar/:id | Bitta taom |
| POST | /api/taomlar | Taom qo'shish |
| PUT | /api/taomlar/:id | Taomni yangilash |
| DELETE | /api/taomlar/:id | Taomni o'chirish |

## Qidiruv
GET /api/taomlar?q=osh

## Server
http://localhost:3000

## Jonli sayt
GitHub Pages havolasini shu yerga yozing.
