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
        explanation: "Många användare kan inte använda mus, till exempel vid motorisk nedsättning."
    }

    const question5 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "WCAG står för Website Color Accessibility Guide.",
        answer: ["Falskt"],
        explanation: "WCAG (Web Content Accessibility Guidelines) är de internationella riktlinjerna för tillgängligt webbinnehåll."
    }

    const question6 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "4.5:1 är det minsta kontrastvärdet som krävs för WCAG nivå AA för vanlig brödtext.",
        answer: ["Sant"],
        explanation: "Stor text (minst 24 px, eller 18,66 px fet) klarar sig med 3:1."
    }

    const question7 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "En div är det HTML-element som passar bäst för något man klickar på för att utföra en handling.",
        answer: ["Falskt"],
        explanation: "En button går att nå med Tab och aktivera med Enter eller mellanslag, utan extra kod."
    }

    const question8 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "Tab är tangenten som flyttar fokus till nästa element på en webbsida.",
        answer: ["Sant"],
        explanation: "Shift + Tab flyttar fokus bakåt."
    }

    const question9 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "WCAG bygger på principerna möjlig att uppfatta, hanterbar, begriplig och robust.",
        answer: ["Sant"],
        explanation: "De fyra principerna är: möjlig att uppfatta, hanterbar, begriplig och robust."
    }

    const question10 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "Skärmläsare använder bara text som finns i bilder.",
        answer: ["Falskt"],
        explanation: "Alt-text på bilder, rubriker i rätt ordning, label på formulärfält kan läsas av en skärmläsare."
    }

    const question11 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "Undertexter och syntolkning gör en video mer tillgänglig.",
        answer: ["Sant"],
        explanation: "Autoplay med ljud stör skärmläsare, och blinkande effekter kan utlösa epileptiska anfall. Under texter och syntolkning gör en video mer tillgänglig."
    }

    const question12 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Sant", "Falskt"],
        question: "Synnedsättning, hörselnedsättning och motorisk nedsättning är nedsättningar man behöver tänka på vid webbdesign.",
        answer: ["Sant"],
        explanation: "Alla tre räknas, och fler, till exempel kognitiva nedsättningar."
    }

    /* const question13 = {
        typeOfQuestion: "trueOrFalse",
        alternatives: ["Läs mer","Klicka här","Ladda ner årsrapporten (PDF)","Kontakta kundtjänst"],
        question: "Vilka av följande är bra länktexter?",
        answer: ["Ladda ner årsrapporten (PDF)","Kontakta kundtjänst"],
        explanation: "Länktexten ska beskriva målet även när den läses ensam, som i en skärmläsares länklista."
    } */

    const questions = [question1,question2,question3,question4,question5,question6,question7,question8,question9,question10,question11,question12];

    const themeBtn = document.getElementById ("theme-btn");
    const answerBtn = document.getElementById("answer-btn");
    const restartBtn = document.getElementById("restart-btn");
    const quizSection = document.getElementById ("quiz-section");
    const resultSection = document.getElementById ("result-section");
    const finalScore = document.getElementById ("score");
    const resultMessage = document.getElementById ("result-message");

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
    const choicesEl = document.getElementById ("choices");
    const feedbackEl = document.getElementById ("feedback");

    let score = 0;
    let answered = false;
    let currentIndex = 0;

    function showQuestion() {  
    choicesEl.innerHTML = "";    
    questionEl.textContent = questions[currentIndex].question;
    progressEl.textContent = (`Fråga ${currentIndex + 1} av ${questions.length}`);
    questions[currentIndex].alternatives.forEach((alternative) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        label.classList.add("choice-group__option");
        input.classList.add("choice-group__input");
        input.type = "radio";
        input.name = "answer";
        input.value = alternative;
        label.append(input, alternative);
        choicesEl.append(label);
    });
    }
    showQuestion();

    function showResult() {
        quizSection.hidden = true;
        resultSection.hidden = false;
        finalScore.textContent = (`${score} rätt av ${questions.length}!`);
        const percent = (score / questions.length * 100);
        if (percent > 75) {
            resultMessage.textContent = ("Riktigt bra jobbat!");
            resultSection.classList.add("result--great");
        }
        else if (percent >= 50) {
            resultMessage.textContent = ("Bra");
            resultSection.classList.add("result--good");
        }
        else {
            resultMessage.textContent = ("Underkänt");
            resultSection.classList.add("result--fail");
        }
    }
    answerBtn.addEventListener("click", () => {
        if (answered === true) {
            currentIndex++;
            if (currentIndex === questions.length) {
                showResult();
                return;
            }

            feedbackEl.innerHTML = "";
            feedbackEl.classList.remove("feedback--wrong");
            answered = false;
            answerBtn.textContent = "Svara";
            showQuestion(choicesEl.innerHTML = "");
            return;
            
            }
        const selected = document.querySelector('input[name="answer"]:checked');
            if (selected === null) {
                feedbackEl.textContent = "Välj Sant eller Falskt! 🔫🐣";
            return; 
            }       
            if (selected.value === questions[currentIndex].answer[0]) {
                feedbackEl.textContent = (`✅ Rätt!\n${questions[currentIndex].explanation}`);
                score++;          
                feedbackEl.classList.remove("feedback--wrong");
            }
            else {
                (feedbackEl.textContent = (`❌ Fel!\n${questions[currentIndex].explanation}`));
                feedbackEl.classList.add("feedback--wrong");
                }
        if (currentIndex === questions.length - 1) {
            answerBtn.textContent = "Se resultat";
        }
            else {
                (answerBtn.textContent = "Nästa fråga");
            }
            const allInputs = document.querySelectorAll('input[name="answer"]');
            allInputs.forEach((input) => {
            input.disabled = true;
            });
            
            answered = true;
    });
            
    restartBtn.addEventListener("click", () => {
            score = 0;
            currentIndex = 0;
            feedbackEl.innerHTML = "";
            resultSection.classList.remove("result--fail", "result--good", "result--great");
            feedbackEl.classList.remove("feedback--wrong");
            answered = false;
            answerBtn.textContent = "Svara";
            quizSection.hidden = false;
            resultSection.hidden = true;
            showQuestion();
    });