//A program thet calculates the sum of odd numbers from 1 to 100

let sum = 0;
let i = 1;
for (i; i <= 100; i++) {
    if (i % 2 === 0) {
        continue
    }
    sum += i;
}
//while (i <= 100) {
//  if (i % 2 === 0) {
//       i++;
//       continue
//   } else {
//        sum += i;
//        i++;
//   } 
//}   
console.log(sum);