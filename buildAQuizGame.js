const questions = [

  {
  category: "History",
  question: "In what year did Albert Einstein Publish The Theory of Special Relativity ?",
  choices: ["1905","1900","1901"],
  answer: "1905",
  },

  {
  category: "Science",
  question: "Fundamental unit of charge of an electron ?",
  choices: ["e","2e","3e"],
  answer: "e",
  },

  {
  category: "Science",
  question: "Strongest Electromagnetic Wave ?",
  choices: ["X-rays","UV-Rays","Gamma-Rays"],
  answer: "Gamma-Rays",
  },

  {
  category: "History",
  question: "Year of Northern and Souther Amalgamation In Nigeria ?",
  choices: ["1914","1920","1915"],
  answer: "1914",
  },

  {
  category: "Sports",
  question: "Greatest BasketBall Player Ever ?",
  choices: ["Jordan","Lebron","Kobe"],
  answer: "Jordan",
  }

];

function getRandomQuestion(questionArray){
  let randomQuestionNum = Math.floor(Math.random()*questionArray.length)
  return questionArray[randomQuestionNum];
}

// console.log(getRandomQuestion(questions));


function getRandomComputerChoice(choiceArray){
  let randomChoiceNumber = Math.floor(Math.random()*choiceArray.length);
  return choiceArray[randomChoiceNumber];
};

// console.log(getRandomComputerChoice())

function getResults(questionsObject, computersChoice){
  if(questionsObject.answer === computersChoice){
    return `The computer's choice is correct!`
  }else if(questionsObject.answer !== computersChoice){
    return `The computer's choice is wrong. The correct answer is: ${questionsObject.answer}`
  }
}


console.log(getResults(getRandomQuestion(questions),getRandomComputerChoice(getRandomQuestion(questions).answer)))
