// Create student object with readonly id
let student: { readonly id: number; name: string; age: number } = {
  id: 2,
  name: "shubham",
  age: 21,
};

// Create readonly CONFIG object
type Config = {
  readonly appName: string;
  readonly version: number;
};
let CONFIG: Config = {
  appName: "VJ",
  version: 2.0,
};

// CONFIG.newProperty = "test";

// 3) Readonly array
let nums: readonly number[] = [10, 20, 30];
// nums.push(40); // Error

// 4) Optional email
type User = {
  name: string;
  email?: string;
};

function printEmail(user: User) {
  if (!user.email) console.log("Email not provided");
  else console.log(user.email);
}

printEmail({ name: "Shubham" });
printEmail({ name: "Shubham", email: "s@gmail.com" });

// 5) Product with optional discount
type Product = {
  name: string;
  price: number;
  discount?: number;
};

function getFinalPrice(p: Product) {
  if (p.discount) console.log(p.price - p.discount);
  else console.log(p.price);
}

getFinalPrice({ name: "Watch", price: 2000 });
getFinalPrice({ name: "Bag", price: 1500, discount: 300 });

// 6) Address type with optional flatNo
type Address = {
  city: string;
  area: string;
  flatNo?: number;
};

let addr1: Address = { city: "Pune", area: "Dhankawadi" };
let addr2: Address = { city: "Pune", area: "Hadapsar", flatNo: 101 };

// 7) Employee with nested department
let employee = {
  name: "Suresh",
  department: { id: 1, name: "Sales" },
};
console.log(employee.department.name);

// 8) Nested Order → customer → address
type Order = {
  id: number;
  customer: {
    name: string;
    address: { city: string; pin: number };
  };
};

let order: Order = {
  id: 101,
  customer: { name: "Ram", address: { city: "Pune", pin: 411001 } },
};

console.log(order.customer.address.city, order.customer.address.pin);

// 9) Course with nested trainer
function printCourse(course: {
  title: string;
  trainer: { name: string; experience: number };
}) {
  console.log(course.trainer.name, course.trainer.experience);
}

printCourse({
  title: "TS",
  trainer: { name: "Sagar", experience: 5 },
});

// 10) Car type alias
type Car = { brand: string; price: number };

let c1: Car = { brand: "Mercedes", price: 5000000 };
let c2: Car = { brand: "Audi", price: 4500000 };

// 11) ApiResponse type alias
type ApiResponse = { status: string; message: string };

let success: ApiResponse = { status: "success", message: "Done" };
let error: ApiResponse = { status: "error", message: "Failed" };

// 12) Student type alias (converted)
type Student = { id: number; name: string };

// 13) Reusable Person type
type Person = { name: string; age: number };

let teacher: Person = { name: "Raj", age: 40 };
let student2: Person = { name: "Sagar", age: 21 };
let parents: Person = { name: "Mahesh", age: 50 };

// 14) Todo list
type Todo = { id: number; task: string };

let todos: Todo[] = [
  { id: 1, task: "Study" },
  { id: 2, task: "Practice" },
  { id: 3, task: "Gym" },
  { id: 4, task: "Editing" },
  { id: 5, task: "Breakfast" },
];

// 15) Movie rating
type Movie = { name: string; rating: number };

function printRating(m: Movie) {
  console.log(m.rating);
}
printRating({ name: "Bahubali", rating: 9 });

// 16) BankAccount deposit
type BankAccount = { balance: number };

function deposit(acc: BankAccount, amount: number) {
  acc.balance += amount;
}

let myAcc: BankAccount = { balance: 1000 };
deposit(myAcc, 500);
console.log(myAcc.balance);

// 17) number | string length
function printLength(x: number | string) {
  if (typeof x === "string") console.log(x.length);
}
printLength("hello");
printLength(10);

// 18) number | boolean
let statusVar: number | boolean;
statusVar = 10;
statusVar = true;
// statusVar = "abc"; // Error

// 19) string | string[]
function printData(data: string | string[]) {
  if (typeof data === "string") console.log(data);
  else data.forEach((i) => console.log(i));
}

printData("hello");
printData(["a", "b", "c"]);

// 20) role with fixed values
let role: "admin" | "user" | "guest";
role = "admin";
// role = "xyz"; // Error

// 21) function with fixed values
function showStatus(s: "success" | "error" | "loading") {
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
// };
