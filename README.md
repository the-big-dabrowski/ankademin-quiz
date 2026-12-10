# Quick Quack Quiz

Quick Quack Quiz är ett tillgänglighetsquiz där användaren navigerar genom påståenden som är sanna eller falska.

**Spela här:** [the-big-dabrowski.github.io/ankademin-quiz](https://the-big-dabrowski.github.io/ankademin-quiz/)

## Så fungerar det
- 12 påståenden om tillgänglighet
- När användaren har svarat på alla 12 frågor visas en poängsammanställning: under 50 % rätt ger "Underkänt", 50–75 % ger "Bra" och över 75 % ger "Riktigt bra jobbat!". Användaren får chansen att spela quizet igen genom en "Försök igen!"-knapp.

## Funktioner
- Mörkt och ljust läge, där knappen visar vilket läge man byter till
- Feedback med en förklaring efter varje fråga, oavsett rätt eller fel svar
- Röd ram runt feedbacken för att markera en skillnad mot rätt svar.
- Försök igen-knapp som startar om quizet när man gjort alla 12 frågor
- Tillgängligt: alternativen har label, går att välja med tangentbordet, och färgerna klarar kontrastkravet 4.5:1 i båda lägena
  
## Tekniker
- HTML
- JavaScript
- Sass (7-1-struktur och BEM, återanvänd från mitt eget projekt "Kvackademin")

## Kör lokalt
1. Ladda ner eller klona repot.
2. Öppna mappen i VS Code.
3. Högerklicka på `index.html` och välj **Open with Live Server**.
