const questions = [
    {
      question: "I’m yellow and creamy, made from milk. What am I?",
      options: ["Butter", "Cheese", "Cream", "Yogurt"],
      answer: "Butter"
    },
    {
      question: "I’m long, thin, and made from dough. I go great with sauce. What am I?",
      options: ["Noodles", "Pizza", "Burger", "Rice"],
      answer: "Noodles"
    },
    {
      question: "I’m cold and sweet, and I melt in heat. What am I?",
      options: ["Cake", "Ice Cream", "Candy", "Pie"],
      answer: "Ice Cream"
    },
    {
      question: "I’m green, healthy, and sometimes found in salad. What am I?",
      options: ["Lettuce", "Apple", "Cucumber", "Spinach"],
      answer: "Lettuce"
    },
    {
      question: "I’m a fruit that’s red and often used in ketchup. What am I?",
      options: ["Apple", "Tomato", "Strawberry", "Cherry"],
      answer: "Tomato"
    },
    {
      question: "I’m round, flat, and covered with cheese. What am I?",
      options: ["Donut", "Pizza", "Pancake", "Cookie"],
      answer: "Pizza"
    },
    {
      question: "I’m yellow, curved, and monkeys love me. What am I?",
      options: ["Mango", "Banana", "Papaya", "Pineapple"],
      answer: "Banana"
    },
    {
      question: "I’m crunchy, salty, and come in a bag. What am I?",
      options: ["Chips", "Cake", "Noodles", "Popcorn"],
      answer: "Chips"
    }
  ];
  
  let currentQuestion = 0;
  let score = 0;
  
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("next-btn");
  const resultEl = document.getElementById("result");
  
  function showQuestion() {
    resultEl.textContent = "";
    nextBtn.style.display = "none";
    optionsEl.innerHTML = "";
  
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
  
    q.options.forEach(option => {
      const button = document.createElement("button");
      button.textContent = option;
      button.addEventListener("click", () => checkAnswer(option));
      optionsEl.appendChild(button);
    });
  }
  
  function checkAnswer(selected) {
    const correct = questions[currentQuestion].answer;
    if (selected === correct) {
      resultEl.textContent = "✅ Correct!";
      score++;
    } else {
      resultEl.textContent = `❌ Wrong! The answer was ${correct}.`;
    }
    nextBtn.style.display = "inline-block";
  }
  
  nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showFinalScore();
    }
  });
  
  function showFinalScore() {
    questionEl.textContent = "🎉 Quiz Completed!";
    optionsEl.innerHTML = "";
    resultEl.textContent = `Your score: ${score} / ${questions.length}`;
    nextBtn.style.display = "none";
  }
  
  showQuestion();
  