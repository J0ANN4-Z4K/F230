# ProjectJZ - Mangoperki

Aplikacja webowa do przeglądania mang z możliwością:
- wyszukiwania tytułów
- dodawania do ulubionych i przeczytanych
- dodawania, edytowania i usuwania komentarzy

Projekt wykonany w Node.js z użyciem Express, EJS oraz MongoDB.

## Technologie

- Node.js
- Express.js
- EJS
- MongoDB
- HTML5 / CSS3
- JavaScript

## Szybki start

1. Zainstaluj zależności (dostępne skrypty w `package.json` automatyzują część kroków):

```bash
npm install
# lub (zgodnie ze skryptem projektu) npm prepare
```

2. Uruchom aplikację:

```bash
npm start
# uruchomi: node src/server.js
```

# Endpointy aplikacji Mangoperki

Poniżej znajduje się lista endpointów HTTP dostępnych w aplikacji Mangoperki.
Endpointy obsługują zarządzanie mangami, ulubionymi, przeczytanymi oraz komentarzami.

---

## Strona główna

### GET /
Wyświetla stronę główną aplikacji.  
Zawiera listę mang, możliwość wyszukiwania oraz sekcję komentarzy.

---

## Ulubione mangi

### POST /favorites/add
Dodaje wybraną mangę do listy ulubionych.

---

### POST /favorites/remove
Usuwa mangę z listy ulubionych.

---

### GET /showFavorites
Wyświetla listę mang oznaczonych jako ulubione.

---

### GET /editFavorites
Wyświetla widok umożliwiający edycję listy ulubionych mang.

---

## Przeczytane mangi

### POST /read/add 
Oznacza wybraną mangę jako przeczytaną.

---

### POST /read/remove
Usuwa oznaczenie „przeczytana” z wybranej mangi.

---

### GET /showRead
Wyświetla listę mang oznaczonych jako przeczytane.

---

### GET /editRead
Wyświetla widok edycji przeczytanych mang.

---

## Komentarze

### POST /comments/add
Dodaje nowy komentarz do aplikacji.

---

### POST /comments/edit
Edytuje istniejący komentarz.

---

### POST /comments/delete
Usuwa komentarz z bazy danych.

## Licencja

Projekt jest udostępniony na licencji GNU GPLv3.

## Autorzy

Joanna Żak - klasa 4F nr. 30 w dzienniku