const question1 = {
    typeOfQuestion: "trueOrFalse",
    alternatives: ["Sant", "Falskt"],
    question: "Det räcker att använda färg för att visa att ett formulärfält är felaktigt.",
    answer: ["Falskt"],
    explanation: "Färg räcker inte. Visa felet även med text eller ikon, annars missar till exempel färgblinda det."
}

const question2 = {
    typeOfQuestion: "trueOrFalse",
    alternatives: ["Sant", "Falskt"],
    question: "Bilder som förmedlar information behöver en alt-text.",
    answer: ["Sant"],
    explanation: "Alt-texten läses upp av skärmläsare och visas om bilden inte laddas."
}

const question3 = {
    typeOfQuestion: "trueOrFalse",
    alternatives: ["Sant", "Falskt"],
    question: "En skärmläsare kräver att användaren har en mus.",
    answer: ["Falskt"],
    explanation: "Skärmläsare styrs med tangentbord, eller med gester på mobilen."
}

const question4 = {
    typeOfQuestion: "trueOrFalse",
    alternatives: ["Sant", "Falskt"],
    question: "Alla funktioner på en webbsida ska gå att använda med bara tangentbordet.",
    answer: ["Sant"],
    explanation: "Många kan inte använda mus, till exempel vid motorisk nedsättning."
}

const question5 = {
    typeOfQuestion: "multiChoice",
    alternatives: ["Web Content Accessibility Guidelines", "Web Coding And Clean Guidelines","World Content Access Group","Website Color Accessibility Guide"],
    question: "Vad står WCAG för?",
    answer: ["Web Content Accessibility Guidelines"],
    explanation: "WCAG är de internationella riktlinjerna för tillgängligt webbinnehåll."
}

const question6 = {
    typeOfQuestion: "multiChoice",
    alternatives: ["2:1", "3:1","4.5:1","7:1"],
    question: "Vilken minsta kontrast kräver WCAG nivå AA för vanlig brödtext?",
    answer: ["4.5:1"],
    explanation: "Stor text (minst 24 px, eller 18,66 px fet) klarar sig med 3:1."
}

const question7 = {
    typeOfQuestion: "multiChoice",
    alternatives: ["div", "span","button","p"],
    question: "Vilket HTML-element passar bäst för något man klickar på för att utföra en handling?",
    answer: ["button"],
    explanation: "En button går att nå med Tab och aktivera med Enter eller mellanslag, utan extra kod."
}

const question8 = {
    typeOfQuestion: "multiChoice",
    alternatives: ["Enter", "Tab","Mellanslag","Esc"],
    question: "Vilken tangent flyttar fokus till nästa element på en webbsida?",
    answer: ["Tab"],
    explanation: "Shift + Tab flyttar fokus bakåt."
}

const question9 = {
    typeOfQuestion: "multiChoice",
    alternatives: ["Snabb", "Begriplig","Billig","Färgglad"],
    question: "Vilken av följande är en av WCAG:s fyra principer?",
    answer: ["Begriplig"],
    explanation: "De fyra principerna är: möjlig att uppfatta, hanterbar, begriplig och robust."
}

const question10 = {
    typeOfQuestion: "multipleCorrect",
    alternatives: ["Alt-text på bilder", "Rubriker i rätt ordning","Text som bara finns i bilder","Label på formulärfält"],
    question: "Vilka av följande hjälper den som använder skärmläsare?",
    answer: ["Alt-text på bilder", "Rubriker i rätt ordning","Label på formulärfält"],
    explanation: "Text som bara finns i bilder kan inte läsas av en skärmläsare."
}

const question11 = {
    typeOfQuestion: "multipleCorrect",
    alternatives: ["Undertexter","Syntolkning","Autoplay med ljud","Blinkande effekter"],
    question: "Vilka av följande gör en video mer tillgänglig?",
    answer: ["Undertexter","Syntolkning"],
    explanation: "Autoplay med ljud stör skärmläsare, och blinkande effekter kan utlösa epileptiska anfall."
}

const question12 = {
    typeOfQuestion: "multipleCorrect",
    alternatives: ["Läs mer","Klicka här","Ladda ner årsrapporten (PDF)","Kontakta kundtjänst"],
    question: "Vilka av följande är bra länktexter?",
    answer: ["Ladda ner årsrapporten (PDF)","Kontakta kundtjänst"],
    explanation: "Länktexten ska beskriva målet även när den läses ensam, som i en skärmläsares länklista."
}

const question13 = {
    typeOfQuestion: "multipleCorrect",
    alternatives: ["Synnedsättning","Hörselnedsättning","Motorisk nedsättning","Ingen av dem"],
    question: "Vilka funktionsnedsättningar behöver man tänka på vid webbdesign?",
    answer: ["Synnedsättning","Hörselnedsättning","Motorisk nedsättning"],
    explanation: "Alla tre räknas, och fler, till exempel kognitiva nedsättningar."
}

const questions = [question1,question2,question3,question4,question5,question6,question7,question8,question9,question10,question11,question12,question13];

const themeBtn = document.getElementById ("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("theme-dark");
    if (document.body.classList.contains("theme-dark")) {
    themeBtn.textContent = "Ljust läge";
}   else {
    themeBtn.textContent = "Mörkt läge";
}
});

const progressEl = document.getElementById ("progress");
const questionEl = document.getElementById ("question");

let currentIndex = 0;
function showQuestion() {      

questionEl.textContent = questions[currentIndex].question;
progressEl.textContent = (`Fråga ${currentIndex + 1} av ${questions.length}`);
}
showQuestion()