# Build a Quiz Game

## Description

This project involves creating a quiz game where on each run of
the script, a question is randomly picked from an array of question objects and an answer is randomly picked from an array of answers of any random question object. On each run of the script, a random question and a random answer are picked, it essentially becomes a game of luck where if a random answer is the correct answer to a randomly selected question, you win and if a random answer is the wrong answer to a question, you lose.

## Objective

Fulfill the user stories below and get all the tests to pass to complete the lab.

## Challenge That I Experienced While Working On this

The questions in each  question object needs to be a properly structured question as thus:

`wrong: "Who is the greatest basketball player of all time`

`wrong: "Who is the greatest basketball player of all time?"`

`correct: "Who is the greatest basketball player of all time ?"`

## User Stories

1. You should create an array named **`questions`**.

2. The **`questions`** array should contain at least five objects, each having the keys **`category`**, **`question`** , **`choices`** , and **`answer`**.

3. The **`category`** key should have the value of a string representing a question category.

4. The **`question`** key should have the value of a string representing a question.

5. The **`choices`** key should have the value of an array containing three strings, which are alternative answers to the question.

6. The **`answer`** key should have the value of a string, representing the correct answer to the question. Also, the value of **`answer`** should be included in the **`choices`** array.

7. You should have a function named **`getRandomQuestion`** that takes an array of questions as a parameter and returns a random question object from the array.

8. You should have a function named **`getRandomComputerChoice`** that takes the array of the available choices as a parameter, and returns a random answer to the selected question.

9. You should have a function named **`getResults`** that takes the question object as the first parameter and the computer's choice as the second parameter. The function should return **`The computer's choice is correct! if the answer is correct`**. Otherwise, it returns **`The computer's choice is wrong. The correct answer is: <correct-answer>`** , where **`<correct-answer>`** is the value of the correct answer to the chosen question.

## Tests

1. You should create an array named questions.

2. The questions array should contain at least five objects, each having the keys category, question, choices, and answer.

3. The category key should have the value of a string representing a question category.

4. The question key should have the value of a string representing a question.

5. The choices key should have the value of an array containing three strings.

6. The answer key should have the value of a string.

7. The value of answer should be included in the choices array.

8. You should have a function named getRandomQuestion that takes an array of questions as a parameter and returns a random question object from the array.

9. You should have a function named getRandomComputerChoice that takes the array of the available choices as a parameter, and returns a random answer to the selected question.

10. You should have a function named getResults.

11. Your getResults function should take the question object as the first parameter and the computer's choice as the second parameter.

12. If the computer choice matches the answer, getResults should return The computer's choice is correct!

13. If the computer choice doesn't match the answer, getResults should return The computer's choice is wrong. The correct answer is: **`<correct-answer>`**, where **`<correct-answer>`** is the value of the correct answer to the chosen question.

14. Your getResults function should use exact equality comparison, not substring matching.
