// Create student object with readonly id
var student = {
    id: 2,
    name: "shubham",
    age: 21,
};
var CONFIG = {
    appName: "VJ",
    version: 2.0,
};
// CONFIG.newProperty = "test";
// 3) Readonly array
var nums = [10, 20, 30];
function printEmail(user) {
    if (!user.email)
        console.log("Email not provided");
    else
        console.log(user.email);
}
printEmail({ name: "Shubham" });
printEmail({ name: "Shubham", email: "s@gmail.com" });
function getFinalPrice(p) {
    if (p.discount)
        console.log(p.price - p.discount);
    else
        console.log(p.price);
}
getFinalPrice({ name: "Watch", price: 2000 });
getFinalPrice({ name: "Bag", price: 1500, discount: 300 });
var addr1 = { city: "Pune", area: "Dhankawadi" };
var addr2 = { city: "Pune", area: "Hadapsar", flatNo: 101 };
// 7) Employee with nested department
var employee = {
    name: "Suresh",
    department: { id: 1, name: "Sales" },
};
console.log(employee.department.name);
var order = {
    id: 101,
    customer: { name: "Ram", address: { city: "Pune", pin: 411001 } },
};
console.log(order.customer.address.city, order.customer.address.pin);
// 9) Course with nested trainer
function printCourse(course) {
    console.log(course.trainer.name, course.trainer.experience);
}
printCourse({
    title: "TS",
    trainer: { name: "Sagar", experience: 5 },
});
var c1 = { brand: "Mercedes", price: 5000000 };
var c2 = { brand: "Audi", price: 4500000 };
var success = { status: "success", message: "Done" };
var error = { status: "error", message: "Failed" };
var teacher = { name: "Raj", age: 40 };
var student2 = { name: "Sagar", age: 21 };
var parents = { name: "Mahesh", age: 50 };
var todos = [
    { id: 1, task: "Study" },
    { id: 2, task: "Practice" },
    { id: 3, task: "Gym" },
    { id: 4, task: "Editing" },
    { id: 5, task: "Breakfast" },
];
function printRating(m) {
    console.log(m.rating);
}
printRating({ name: "Bahubali", rating: 9 });
function deposit(acc, amount) {
    acc.balance += amount;
}
var myAcc = { balance: 1000 };
deposit(myAcc, 500);
console.log(myAcc.balance);
// 17) number | string length
function printLength(x) {
    if (typeof x === "string")
        console.log(x.length);
}
printLength("hello");
printLength(10);
// 18) number | boolean
var statusVar;
statusVar = 10;
statusVar = true;
// statusVar = "abc"; // Error
// 19) string | string[]
function printData(data) {
    if (typeof data === "string")
        console.log(data);
    else
        data.forEach(function (i) { return console.log(i); });
}
printData("hello");
printData(["a", "b", "c"]);
// 20) role with fixed values
var role;
role = "admin";
// role = "xyz"; // Error
// 21) function with fixed values
function showStatus(s) {
    console.log(s);
}
showStatus("success");
// 22) direction with switch-case
// let direction: "up" | "down" | "left" | "right" = "up";
// switch (direction) {
//   case "up":
//     console.log("Moving up");
//     break;
//   case "down":
//     console.log("Moving down");
//     break;
//   case "left":
//     console.log("Moving left");
//     break;
//   case "right":
//     console.log("Moving right");
//     break;
// }
