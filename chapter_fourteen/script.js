/*
A program that find the multiplate of 3, 5, or both between numbers 1 and 100
When a multiplate of 3 is found it will print Buzz
When a multiplate of 5 is found it will print Fizz
and when a multiplates of both is found it will print Fizz_Buzz
For numbers that are not 3 or 5 an therefore are not a multiplate of both it wil print the number 
*/

let number = 1;
while (number <= 100) {
    if (number % 3 === 0 && number % 5 === 0) {
        console.log("Fizz_Buzz");
    } else if (number % 5 === 0) {
        console.log("Fizz");
    } else if (number % 3 === 0) {
        console.log("Buzz");
    } else {
        console.log(number);
    }
    number++;
}
