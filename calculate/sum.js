console.log("sum.js file is running")

var x = "This is x value from sum.js file"
// export var x = "This is x value from sum.js file"

function sum(a, b){
    console.log(a + b)
}


module.exports = {x, sum};