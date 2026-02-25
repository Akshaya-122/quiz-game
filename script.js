let quiz = [
    {
        type: "single",
        question: "Which language is used for web pages?",
        options: ["C", "HTML", "Python"],
        answer: "HTML"
    },
    {
        type: "multi",
        question: "Select frontend technologies",
        options: ["HTML", "CSS", "Java"],
        answer: ["HTML", "CSS"]
    },
    {
        type: "text",
        question: "Fill in the blank: JS runs in the ______",
        answer: "browser"
    }
];
let index = 0;
let score = 0;
function loadQuestion() {
    let q = quiz[index];
    document.getElementById("question").innerText = q.question;
    let optDiv = document.getElementById("options");
    optDiv.innerHTML = "";
    document.getElementById("textAns").style.display = "none";
    if (q.type === "single") {
        q.options.forEach(opt => {
            optDiv.innerHTML +=
                `<label><input type="radio" name="ans" value="${opt}"> ${opt}</label><br>`;
        });
    }
    if (q.type === "multi") {
        q.options.forEach(opt => {
            optDiv.innerHTML +=
                `<label><input type="checkbox" value="${opt}"> ${opt}</label>`;
        });
    }
    if (q.type === "text") {
        document.getElementById("textAns").style.display = "block";
    }
}
function next() {
    checkAnswer();
    index++;
    if (index < quiz.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerText="";
        document.getElementById("options").innerHTML="";
        document.getElementById("textAns").style.display="none";
        document.querySelector("button").style.display="none";
        document.getElementById("finalscore").innerText =
            "Your Score: " + score + " / " + quiz.length;
    }
}
function checkAnswer() {
    let q = quiz[index];
    if (q.type === "single") {
        let selected = document.querySelector('input[name="ans"]:checked');
        if (selected && selected.value === q.answer) {
            score++;
        }
    }
    if (q.type === "multi") {
        let checked = document.querySelectorAll('input[type="checkbox"]:checked');
        let values = Array.from(checked).map(c => c.value);

        let correct = q.answer.slice().sort().toString();
        let selected = values.slice().sort().toString();
            if(selected === correct)
        {
            score++;
        }
    }
    if (q.type === "text") {
        let text=document.getElementById("textAns").value.toLowerCase(); {
            score++;
        }
        document.getElementById("textAns").value = "";
    }
}
loadQuestion();