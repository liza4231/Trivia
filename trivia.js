import inquirer from "inquirer";

// Trivia Questions
const questions = [
  {
    question: "What does the earth revolve around?",
    choices: ["The Sun", "The Moon", "Mars", ""],
    answer: "The Sun"
  },
  {
    question: "What is the color of the sky?",
    choices: ["Blue", "Green", "Red", ""],
    answer: "Blue"
  },
  {
    question: "What is the color of grass?",
    choices: ["Blue", "Green", "Red", ""],
    answer: "Green"
  }
];

// Game Variables
let score = 0;
let timeLeft = 30;
let timer;

// Timer Function
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    process.stdout.write(`\r Time Left: ${timeLeft}s `);

    if (timeLeft <= 0) {
      clearInterval(timer);
      console.log("\n Time's up!");
      endGame();
    }
  }, 1000);
}

// Ask Questions Sequentially ---
async function askQuestions() {
    console.log("------------------------------");
    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];

    const userAnswer = await inquirer.prompt([
        {
        type: "list",
        name: "answer",
        message: q.question,
        choices: q.choices
        }
    ]);

    if (userAnswer.answer === q.answer) {
        console.log("Correct!");
        score++;
    } else {
        console.log("Incorrect.");
    }

    console.log("------------------------------");
    }

    endGame();
}

// --- Game Summary ---
function endGame() {
  clearInterval(timer);

  console.log("\nGame Over!");
  console.log(`You scored: ${score}/${questions.length}`);

  // Using an array iteration method (filter)
  const correctQuestions = questions.filter((q, index) => index < score);

  console.log(`You got ${correctQuestions.length} questions correct!`);
  process.exit();
}

// --- Start the Game ---
async function startGame() {
  console.log("Welcome to the Trivia Game!");

  const start = await inquirer.prompt([
    {
      type: "confirm",
      name: "begin",
      message: "Start the quiz?"
    }
  ]);

  if (start.begin) {
    startTimer();
    askQuestions();
  } else {
    console.log("Goodbye!");
  }
}

startGame();
