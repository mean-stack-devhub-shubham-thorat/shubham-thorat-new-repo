// Que 1
function getSquare(num: number): number {
  return num * num;
}
console.log(getSquare(8));
console.log(getSquare(12));

// Que 2
function getEven(num: number): boolean {
  return num % 2 == 0;
}
console.log(getEven(5));
console.log(getEven(9));

// Que 3
function getGreeting(name: string): string {
  return "Good Morning" + name;
}
console.log(getGreeting("Shubham"));

// Que 4
function getGreet(name: string): string {
  return "Hello World" + name;
}
console.log(getGreet("Mohit"));

// Que 5
function logMessage(message: string, prefix?: string): void {
  console.log(prefix ? prefix + " : " + message : message);
}
logMessage("Hello");
logMessage("Hello World!");

// Que 6
function increment(value: number, step: number = 1): number {
  return value + step;
}
console.log(increment(5));

// Que 7
function discount(value: number, disc: number = 5): number {
  return value - (value * disc) / 100;
}
console.log(discount(100));

// Que 8
function welcome(names: string = "Guest"): string {
  return "welcome" + names;
}
console.log(welcome("shubham")); // Welcome Home
console.log(welcome()); // Welcome Guest

// Que 9
function sumNumbers(...nums: number[]): number {
  let total = 0;
  for (let n of nums) {
    total += n;
  }
  return total;
}

// Que 10
function joinStrings(...words: string[]): string {
  return words.join(" ");
}

console.log(joinStrings("Hello", "Shubham", "Thorat"));

// Que 11
function logValues(...values: any[]): void {
  console.log(values);
}

logValues(10, "test", true, 5.5);

// Que 12
const double = (num: number): number => num * 2;

console.log(double(6));

// Que 13
const sayHello = (): void => console.log("Hello!");

sayHello();
