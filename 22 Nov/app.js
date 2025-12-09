// Que 1
function getSquare(num) {
    return num * num;
}
console.log(getSquare(8));
console.log(getSquare(12));
// Que 2
function getEven(num) {
    return num % 2 == 0;
}
console.log(getEven(5));
console.log(getEven(9));
// Que 3
function getGreeting(name) {
    return "Good Morning" + name;
}
console.log(getGreeting("Shubham"));
// Que 4
function getGreet(name) {
    return "Hello World" + name;
}
console.log(getGreet("Mohit"));
// Que 5
function logMessage(message, prefix) {
    console.log(prefix ? prefix + " : " + message : message);
}
logMessage("Hello");
logMessage("Hello World!");
// Que 6
function increment(value, step) {
    if (step === void 0) { step = 1; }
    return value + step;
}
console.log(increment(5));
// Que 7
function discount(value, disc) {
    if (disc === void 0) { disc = 5; }
    return value - (value * disc) / 100;
}
console.log(discount(100));
// Que 8
function welcome(names) {
    if (names === void 0) { names = "Guest"; }
    return "welcome" + names;
}
console.log(welcome("shubham")); // Welcome Home
console.log(welcome()); // Welcome Guest
// Que 9
function sumNumbers() {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    var total = 0;
    for (var _a = 0, nums_1 = nums; _a < nums_1.length; _a++) {
        var n = nums_1[_a];
        total += n;
    }
    return total;
}
// Que 10
function joinStrings() {
    var words = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        words[_i] = arguments[_i];
    }
    return words.join(" ");
}
console.log(joinStrings("Hello", "Shubham", "Thorat"));
// Que 11
function logValues() {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    console.log(values);
}
logValues(10, "test", true, 5.5);
// Que 12
var double = function (num) { return num * 2; };
console.log(double(6));
// Que 13
var sayHello = function () { return console.log("Hello!"); };
sayHello();
