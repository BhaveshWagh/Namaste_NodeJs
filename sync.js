// how executions is happend behinde the scene
// Step 1: Global executions context is created in the memory and all the functions and variables are stored in the memory and then the code is executed line by line.
// Step 2: When the code is executed line by line, the functions are called and the variables are accessed and the values are returned and stored in the memory.



console.log("Hello World!");

var a = 1078698;
var b = 20986;

function multiply(a, b) {
    const result = a * b;
    return result;
}

var c = multiply(a, b);

console.log("Multiplication result is", c);
