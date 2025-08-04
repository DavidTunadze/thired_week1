//A program that prints a checkerboard-like grid

let size = 8;
let border = "";

for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
        if ((x + y) % 2 === 0) {
            border += " ";
        } else {
            border += "#";
        }
    }
    border += "\n";
}
console.log(border);