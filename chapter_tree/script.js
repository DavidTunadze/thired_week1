//The user enters the desired number and we print helo as many taim as this number is

let userNumber = parseInt(prompt("Enter the number you want"));
let counter = 1;

for (counter; counter <= userNumber; counter++) {
    console.log("HElo");
}

// while (counter <= userNumber) {
//     console.log("Helo");
//     counter++;
// }