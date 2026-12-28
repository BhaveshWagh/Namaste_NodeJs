const fs = require('fs');
const https = require('https');

console.log("Hello World!");

var a = 1078698;
var b = 20986;

https.get('https://jsonplaceholder.typicode.com/todos/1', (res) => {
    console.log("Fetched Data Successfully");
});

setTimeout(() => {
    console.log("This is a setTimeout function");
}, 5000);

// Synchronous programming is a programming paradigm where tasks are executed one after another, blocking the execution of subsequent tasks until the current task is completed. In synchronous programming, each task must finish before the next one can begin, which can lead to delays and inefficiencies, especially when dealing with I/O operations or tasks that take a long time to complete.
// This function actually block the main thread and wait for the file to be read completely before moving on to the next line of code. This can cause delays and inefficiencies, especially if the file is large or if there are multiple files to read.

fs.readFileSync("./file.txt", "utf8");

console.log("This will only execute after the file is read completely");

// Asynchronous programming is a programming paradigm that allows for non-blocking operations, enabling the execution of multiple tasks concurrently without waiting for each task to complete before moving on to the next one. In asynchronous programming, tasks can be initiated and then continue executing other code while waiting for the results of those tasks to become available. This is particularly useful in scenarios where tasks involve I/O operations, such as reading files, making network requests, or interacting with databases, which can take an unpredictable amount of time to complete.
fs.readFile("./file.txt", "utf8", (err, data) => {
    console.log("File read successfully", data);
});

function multiply(a, b) {
    const result = a * b;
    return result;
}

var c = multiply(a, b);

console.log("Multiplication result is", c);

// O/p : 
// Hello World!
// Multiplication result is 22637556228
// File read successfully This is the file data.
// Fetched Data Successfully
// This is a setTimeout function


