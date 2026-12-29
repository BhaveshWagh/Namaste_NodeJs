const fs = require('fs');

console.log("Hello World!");

fs.readFileSync("./file.txt", "utf8");
console.log("This will execute only after reading the file");

var a = 1078698;
var b = 20986;  

fs.readFile("./file.txt", "utf8", (err, data) => {
    console.log("File read successfully: ", data);
});

setTimeout(() => {
    console.log("This is a setTimeout function run after 5 seconds");
}, 5000);


function multiply(a, b) {
    const result = a * b;
    return result;
}

const c = multiply(a, b);

console.log("Multiplication result is", c);
