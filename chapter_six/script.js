//A program that asks the user to guess a secret number
let userNumber = null;
const secretNumber = Math.floor(Math.random() * 10) + 1;
console.log(secretNumber);
do {
     userNumber = parseInt(prompt("Guess the se ret number"));
} while (userNumber !== secretNumber);

// while (userNumber !== secretNumber) {
//     userNumber = parseInt(prompt("Guess the secret number"));
//     console.log(userNumber === secretNumber ? secretNumber : userNumber);
// }
