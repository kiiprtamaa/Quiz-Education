const questions = [
    {
        q: "Ibukota Indonesia adalah?",
        options: ["Bandung", "Jakarta", "Surabaya", "Medan"],
        answer: 1
    },
    {
        q: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: 1
    },
    {
        q: "Hari setelah Senin?",
        options: ["Minggu", "Selasa", "Rabu", "Kamis"],
        answer: 1
    },
    {
        q: "Air membeku menjadi?",
        options: ["Uap", "Es", "Gas", "Api"],
        answer: 1
    },
    {
        q: "Warna bendera Indonesia?",
        options: ["Merah Putih", "Biru Putih", "Hijau Kuning", "Hitam Putih"],
        answer: 0
    }
];

let index = 0;
let score = 0;

function showQuestion() {
    if (index >= questions.length) {
        document.getElementById("quiz").innerHTML = "";
        document.getElementById("options").innerHTML = "";
        document.getElementById("result").innerHTML =
            `🎉 Skor kamu: ${score}/${questions.length}`;
        return;
    }

    let q = questions[index];

    document.getElementById("quiz").innerHTML =
        `<h2>${q.q}</h2>`;

    let buttons = "";

    q.options.forEach((opt, i) => {
        buttons += `<button onclick="checkAnswer(${i})">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = buttons;
}

function checkAnswerختيار(selected) {
    let correct = questions[index].answer;

    if (selected === correct) {
        score++;
    }

    index++;
    showQuestion();
}

// FIX typo function name
function checkAnswer(selected) {
    let correct = questions[index].answer;

    if (selected === correct) {
        score++;
    }

    index++;
    showQuestion();
}

showQuestion();