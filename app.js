// require("./xyz.")
// import { sum, x  } from "./calculate/sum.js"
// import multiply from "./calculate/multiply.js"
const utils = require("node:util")
const {multiply} = require("./calculate/multiply.js")
const {sum, x} = require("./calculate/sum.js")

const data = require("./data.json")
// const {x, sum} = require("./sum.js")
utils.debuglog("app.js file is running")

// var a = "Hello, World!";
// var b = "This is a test.";
// console.log(a + " " + b);

//  "global" object in Node.js is an object that provides access to global variables and functions. 
//  It is similar to the window object in browsers, but it is specific to the Node.js environment. 
//  The global object contains properties and methods that are available throughout the entire Node.js
//  application, such as setTimeout, setInterval, console, process, and many others.
// console.log(global)
// o/p >
//  <ref *1> Object [global] {
//   global: [Circular *1],
//   clearImmediate: [Function: clearImmediate],
//   setImmediate: [Function: setImmediate] {
//     Symbol(nodejs.util.promisify.custom): [Getter]
//   },
//   clearInterval: [Function: clearInterval],
//   clearTimeout: [Function: clearTimeout],
//   setInterval: [Function: setInterval],
//   setTimeout: [Function: setTimeout] {
//     Symbol(nodejs.util.promisify.custom): [Getter]
//   },
//   queueMicrotask: [Function: queueMicrotask],
//   structuredClone: [Function: structuredClone],
//   atob: [Function: atob],
//   btoa: [Function: btoa],
//   performance: [Getter/Setter],
//   fetch: [Function: fetch],
//   crypto: [Getter],
//   navigator: [Getter]
// }

// console.log(this)
// {} - Empty object because in nodejs this refers to module.exports which is an empty object by default

// console.log(globalThis) // globalThis is a standard way to access the global object in any JavaScript environment (browser, Node.js, etc.)
// its just a reference to the global object, so it will have the same properties and methods as the global object.

console.log(globalThis === global) // true

console.log(globalThis === this) // false - because this refers to module.exports which is an empty object by default

// console.log(globalThis === module.exports) // false - because module.exports is an empty object by default

// console.log(globalThis === exports) // false - because exports is an empty object by default

// console.log(globalThis === process) // false - because process is an object that provides information about the current Node.js process, and it is not the same as the global object.

// console.log(process) // process is an object that provides information about the current Node.js process,
//  such as the version of Node.js, the platform, the environment variables, and many other properties and methods.


const a = 10;
const b = 20;

sum(a, b) // 30
multiply(a, b) // 200
console.log(x)

console.log(data) // { name: 'Bhavesh Wagh', city: 'Pune', country: 'India' }
console.log(JSON.stringify(data)) // {"name":"Bhavesh Wagh","city":"Pune","country":"India"}
console.log(data.name) // Bhavesh Wagh

