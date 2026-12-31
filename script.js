
const planets = {
    mercury: {
        name: "عطارد",
        position: "اول",
        moons: "۰",
        year: "۸۸ روز زمینی",
        day: "حدود ۵۹ روز زمینی",
        description: "عطارد نزدیک‌ترین سیاره به خورشید و کوچک‌ترین سیاره منظومه شمسی است. سطح آن سنگی و پر از گودال‌هایی است که بر اثر برخورد اجرام فضایی به وجود آمده‌اند.",
        extra: "عطارد جو بسیار نازکی دارد. به همین دلیل دمای سطح آن در روز و شب تفاوت بسیار زیادی دارد. با وجود نزدیکی به خورشید، داغ‌ترین سیاره نیست!"
    },

    venus: {
        name: "زهره",
        position: "دوم",
        moons: "۰",
        year: "۲۲۵ روز زمینی",
        day: "حدود ۲۴۳ روز زمینی",
        description: "زهره دومین سیاره از خورشید است. اندازه آن به زمین نزدیک است، اما شرایط سطح آن بسیار متفاوت است.",
        extra: "زهره داغ‌ترین سیاره منظومه شمسی است. ابرهای ضخیم و جو بسیار متراکم آن گرمای زیادی را در خود نگه می‌دارند. زهره برخلاف بیشتر سیاره‌ها در جهت مخالف می‌چرخد."
    },

    earth: {
        name: "زمین",
        position: "سوم",
        moons: "۱",
        year: "۳۶۵ روز و حدود ۶ ساعت",
        day: "حدود ۲۴ ساعت",
        description: "زمین خانه ماست! سومین سیاره از خورشید است و آب مایع، هوا و شرایط مناسبی برای زندگی دارد. بخش زیادی از سطح آن را آب پوشانده است.",
        extra: "زمین یک قمر طبیعی به نام ماه دارد. حرکت وضعی زمین باعث به وجود آمدن شب و روز می‌شود و حرکت انتقالی آن به دور خورشید یک سال را تشکیل می‌دهد."
    },

    mars: {
        name: "مریخ",
        position: "چهارم",
        moons: "۲",
        year: "۶۸۷ روز زمینی",
        day: "حدود ۲۴ ساعت و ۳۷ دقیقه",
        description: "مریخ چهارمین سیاره از خورشید است. به دلیل وجود مواد آهن‌دار در خاک و سنگ‌هایش، رنگ آن سرخ به نظر می‌رسد.",
        extra: "مریخ دو قمر کوچک به نام‌های فوبوس و دیموس دارد. دانشمندان با فرستادن ربات‌های کاوشگر، سطح این سیاره را بررسی می‌کنند."
    },

    jupiter: {
        name: "مشتری",
        position: "پنجم",
        moons: "بسیاری",
        year: "حدود ۱۲ سال زمینی",
        day: "حدود ۱۰ ساعت",
        description: "مشتری بزرگ‌ترین سیاره منظومه شمسی است. این سیاره یک غول گازی است و از گازهای فراوان تشکیل شده است.",
        extra: "لکه سرخ بزرگ مشتری یک طوفان بسیار بزرگ است که مدت زیادی ادامه داشته است. مشتری قمرهای زیادی دارد و یکی از آن‌ها گانیمد نام دارد که از بزرگ‌ترین قمرهای منظومه شمسی است."
    },

    saturn: {
        name: "زحل",
        position: "ششم",
        moons: "بسیاری",
        year: "حدود ۲۹ سال زمینی",
        day: "حدود ۱۰ ساعت و ۴۰ دقیقه",
        description: "زحل ششمین سیاره از خورشید است. این سیاره به خاطر حلقه‌های بزرگ و زیبایش شهرت دارد.",
        extra: "حلقه‌های زحل از تکه‌های بسیار زیاد یخ، غبار و سنگ ساخته شده‌اند. زحل هم مانند مشتری یک غول گازی است."
    },

    uranus: {
        name: "اورانوس",
        position: "هفتم",
        moons: "بسیاری",
        year: "حدود ۸۴ سال زمینی",
        day: "حدود ۱۷ ساعت",
        description: "اورانوس هفتمین سیاره از خورشید است. رنگ آبی مایل به سبز آن به دلیل وجود گاز متان در جو آن است.",
        extra: "اورانوس بسیار سرد است و حلقه‌های کم‌رنگی دارد. یکی از ویژگی‌های عجیب آن این است که تقریباً به پهلو می‌چرخد."
    },

    neptune: {
        name: "نپتون",
        position: "هشتم",
        moons: "بسیاری",
        year: "حدود ۱۶۵ سال زمینی",
        day: "حدود ۱۶ ساعت",
        description: "نپتون هشتمین و دورترین سیاره از خورشید است. این سیاره رنگ آبی دارد و بادهای بسیار شدیدی در جو آن می‌وزند.",
        extra: "نپتون یک غول یخی است. یکی از قمرهای معروف آن تریتون نام دارد. نور خورشید برای رسیدن به نپتون زمان زیادی در راه است."
    }
};


// عناصر مربوط به بخش اطلاعات سیاره

const planetCards = document.querySelectorAll(".planet-card");

const detailsPlanet = document.getElementById("details-planet");
const detailsTexture = document.querySelector(".details-texture");

const planetName = document.getElementById("planet-name");
const planetDescription = document.getElementById("planet-description");
const planetPosition = document.getElementById("planet-position");
const planetMoons = document.getElementById("planet-moons");
const planetYear = document.getElementById("planet-year");
const planetDay = document.getElementById("planet-day");
const planetExtra = document.getElementById("planet-extra");

const resetButton = document.getElementById("reset-planet");


// نمایش اطلاعات سیاره انتخاب‌شده

function showPlanet(id) {

    const selectedPlanet = planets[id];

    if (!selectedPlanet) {
        return;
    }

    planetName.textContent = selectedPlanet.name;
    planetDescription.textContent = selectedPlanet.description;
    planetPosition.textContent = selectedPlanet.position;
    planetMoons.textContent = selectedPlanet.moons;
    planetYear.textContent = selectedPlanet.year;
    planetDay.textContent = selectedPlanet.day;
    planetExtra.textContent = selectedPlanet.extra;

    // تغییر ظاهر سیاره بزرگ در بخش اطلاعات
    const selectedCard = document.querySelector(
        `.planet-card[data-planet="${id}"]`
    );

    const smallPlanet = selectedCard.querySelector(".planet");
    const smallTexture = selectedCard.querySelector(".planet-texture");

    detailsPlanet.className = "details-planet " + id;

    detailsPlanet.style.background =
        getComputedStyle(smallPlanet).background;

    detailsTexture.style.background =
        getComputedStyle(smallTexture).background;

    // بازگشت چرخش سیاره بزرگ به حالت اولیه
    detailsPlanet.style.transform = "rotateX(0deg) rotateY(0deg)";

    document.getElementById("details").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// کلیک روی کارت سیاره‌ها

planetCards.forEach((card) => {

    card.addEventListener("click", () => {

        if (card.dataset.dragged === "true") {
            card.dataset.dragged = "false";
            return;
        }

        showPlanet(card.dataset.planet);

    });

});


// چرخاندن سیاره‌های کوچک

function makeRotatable(sphere, card) {

    let rotationX = 0;
    let rotationY = 0;

    let startX = 0;
    let startY = 0;

    let dragging = false;
    let moved = false;

    sphere.addEventListener("pointerdown", (event) => {

        dragging = true;
        moved = false;

        startX = event.clientX;
        startY = event.clientY;

        sphere.setPointerCapture(event.pointerId);

    });

    sphere.addEventListener("pointermove", (event) => {

        if (!dragging) return;

        const changeX = event.clientX - startX;
        const changeY = event.clientY - startY;

        if (Math.abs(changeX) > 3 || Math.abs(changeY) > 3) {
            moved = true;
        }

        rotationY += changeX;
        rotationX -= changeY;

        sphere.style.transform =
            `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;

        startX = event.clientX;
        startY = event.clientY;

    });

    function stopRotation() {

        if (!dragging) return;

        dragging = false;

        if (moved && card) {

            card.dataset.dragged = "true";

            setTimeout(() => {
                card.dataset.dragged = "false";
            }, 300);

        }

    }

    sphere.addEventListener("pointerup", stopRotation);
    sphere.addEventListener("pointercancel", stopRotation);

}


// فعال کردن چرخش سیاره‌های کوچک

document.querySelectorAll(".planet-card").forEach((card) => {

    const sphere = card.querySelector(".planet");

    makeRotatable(sphere, card);

});


// چرخاندن سیاره بزرگ در قسمت اطلاعات

makeRotatable(detailsPlanet, null);


// بازگرداندن سیاره بزرگ به حالت اولیه

resetButton.addEventListener("click", () => {

    detailsPlanet.style.transform = "rotateX(0deg) rotateY(0deg)";

});


// آزمون منظومه شمسی

const questions = [
    {
        question: "بزرگ‌ترین سیاره منظومه شمسی کدام است؟",
        answers: ["زمین", "مشتری", "مریخ"],
        correct: "مشتری"
    },

    {
        question: "خورشید چه نوع جرمی است؟",
        answers: ["سیاره", "قمر", "ستاره"],
        correct: "ستاره"
    },

    {
        question: "کدام سیاره به حلقه‌های زیبایش معروف است؟",
        answers: ["زحل", "عطارد", "زمین"],
        correct: "زحل"
    },

    {
        question: "ما روی کدام سیاره زندگی می‌کنیم؟",
        answers: ["مریخ", "زمین", "نپتون"],
        correct: "زمین"
    },

    {
        question: "کدام سیاره دورترین سیاره اصلی از خورشید است؟",
        answers: ["زهره", "مشتری", "نپتون"],
        correct: "نپتون"
    }
];


let currentQuestion = 0;
let score = 0;
let answered = false;

const quizQuestion = document.getElementById("quiz-question");
const quizAnswers = document.getElementById("quiz-answers");
const quizResult = document.getElementById("quiz-result");
const quizNumber = document.getElementById("quiz-number");
const quizScore = document.getElementById("quiz-score");
const nextButton = document.getElementById("next-question");


// نمایش سؤال

function showQuestion() {

    const question = questions[currentQuestion];

    answered = false;

    quizQuestion.textContent = question.question;

    quizNumber.textContent =
        `سؤال ${currentQuestion + 1} از ${questions.length}`;

    quizScore.textContent = `امتیاز: ${score}`;

    quizResult.textContent = "";

    nextButton.disabled = true;
    nextButton.textContent = "سؤال بعدی";

    quizAnswers.innerHTML = "";

    question.answers.forEach((answer) => {

        const button = document.createElement("button");

        button.className = "quiz-answer";
        button.textContent = answer;

        button.addEventListener("click", () => {

            checkAnswer(answer, button);

        });

        quizAnswers.appendChild(button);

    });

}


// بررسی پاسخ

function checkAnswer(answer, selectedButton) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    const buttons = quizAnswers.querySelectorAll("button");

    buttons.forEach((button) => {

        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }

    });

    if (answer === correctAnswer) {

        score++;

        quizResult.textContent = "آفرین! پاسخ تو کاملاً درست است! 🎉";

    } else {

        selectedButton.classList.add("wrong");

        quizResult.textContent =
            "اشکالی ندارد! پاسخ درست " + correctAnswer + " بود.";

    }

    quizScore.textContent = `امتیاز: ${score}`;

    nextButton.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "دیدن نتیجه آزمون";
    }

}


// رفتن به سؤال بعدی

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        quizQuestion.textContent =
            "آفرین کاوشگر فضایی! آزمون تمام شد. 🚀";

        quizAnswers.innerHTML = "";

        quizResult.textContent =
            `تو از ${questions.length} سؤال، ${score} پاسخ درست داشتی!`;

        quizNumber.textContent = "پایان آزمون";

        nextButton.textContent = "شروع دوباره آزمون";

        nextButton.disabled = false;

        nextButton.onclick = () => {

            currentQuestion = 0;
            score = 0;

            nextButton.onclick = null;

            showQuestion();

        };

        return;
    }

    showQuestion();

});


// شروع آزمون

showQuestion();
