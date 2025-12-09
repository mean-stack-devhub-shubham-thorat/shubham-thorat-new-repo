// Array
// Ex 1
let array: number[];
array = [10, 20, 30];
console.log(array);

// Ex 2
let userName: String[];
userName = ["sai", "rahul", "kunal", "pavan"];
console.log(userName);

// Ex 3
let isPass: Boolean[];
isPass = [true, false];
console.log(isPass);

// Ex 4
let userages: Array<number>;
userages = [231, 312];
console.log(userages);

// Ex 5
let names: Array<String>;
names = ["salman", "ravi"];
console.log(names);

// Ex 6
let studentName: Array<string>;
names = ["shankar", "rohit", "amit"];
console.log(names);

// Ex 7
let className: Array<string>;
className = ["divA", "divB", "divD", "divC"];
console.log(className);

// Ex 8
let college: Array<string>;
college = [
  "bhonsala military college",
  "k.k wagh college",
  "gokhale education society",
];
console.log(college);

// Ex 9
let city: Array<string>;
city = ["pune", "nashik"];
console.log(city);

// Ex 10
let cityPincode: Array<number>;
cityPincode = [411014, 411021, 410021, 458941];
console.log(cityPincode);

// Ex 11
let fruits: String[];
fruits = ["apple", "mango", "banana", "chickoo", "guava", "pineapple"];
console.log(fruits);

// Ex 12
let marks: number[];
marks = [50, 60, 70, 90, 80, 100];
console.log(marks);

// Ex 13
let products: string[];
products = ["watch", "mobile", "tv", "refrigerator", "washing machine"];
console.log(marks);

// Ex 14
let rollNo: number[];
rollNo = [1, 2, 3, 4, 5, 6, 8, 7, 9];
console.log(rollNo);

// Ex 15
let subjects: string[];
subjects = [
  "math",
  "science",
  "english",
  "history",
  "geography",
  "hindi",
  "marathi",
];
console.log(subjects);

// Ex 16
let countries: string[];
countries = [
  "india",
  "china",
  "japan",
  "nepal",
  "bhutan",
  "bangladesh",
  "myanmar",
  "afghanistan",
];
console.log(countries);

// Ex 17
let prices: number[];
prices = [100, 200, 300, 400, 500, 600];
console.log(prices);

// Ex 18
let ageLimitForPlayer: number[];
ageLimitForPlayer = [15, 18, 16, 17, 19, 20];
console.log(ageLimitForPlayer);

// Ex 19
let votelimit: Number[];
votelimit = [18, 19, 20, 30, 40, 50, 60];
console.log(votelimit);

// Ex 20
let voteOrNo: Boolean[];
voteOrNo = [true, false, false];
console.log(voteOrNo);

// Multidimensional Array
// Ex 1
let matrix: string[][];
matrix = [
  ["A1", "A2", "A3"],
  ["B1", "B2", "B3"],
  ["C1", "C2", "C3"],
];
console.log(matrix[1][1]); // B2

//  Ex 2
let years: number[][];
years = [
  [2011, 2012, 2013],
  [2014, 2015, 2016],
  [2017, 2018, 2019],
];
console.log(years[0][0]);
console.log(years[1][1]);
console.log(years[2][2]);

// Ex 3
let animal: string[][];
animal = [
  ["dog", "cat", "rabbit"],
  ["cow", "sheep", "rat"],
  ["goat", "lion", "wolf"],
];
console.log(animal[0][1]);
console.log(animal[2][0]);
console.log(animal[1][1]);

// Ex 4
let age: number[][];
age = [
  [18, 19, 20],
  [21, 22, 23],
  [24, 25, 26],
];
console.log(age[2][1]);
console.log(age[0][2]);

// Ex 5
let bird: string[][];
bird = [
  ["pigeon", "hen", "sparrow"],
  ["peacock", "falcon", "duck"],
  ["hummingbird", "eagle", "owl"],
];
console.log(bird[0][2]);
console.log(bird[1][2]);

// Ex 6
let pricePool: number[][];
pricePool = [
  [1001, 2001, 3001],
  [4001, 5001, 6001],
  [7001, 8001, 9001],
];
console.log(pricePool[2][2]);
console.log(pricePool[0][0]);

// Ex 7
let food: string[][];
food = [
  ["pizza", "burger", "pasta"],
  ["fries", "pavbhaji", "maggi"],
];
console.log(food[0][2]);
console.log(food[1][0]);

// Tuple
let userInfo: [String, number, boolean];
userInfo = ["samar", 24, true];
console.log(userInfo);

// Example 1
let userages1: [Number, Number];
userages1 = [26, 26];
console.log(userages1);

// Example 2
let user: [String, Number];
user = ["ravi", 22];
console.log(user);

// Example 4
let info: [String, number, String?];
info = ["shubham", 100, "dinesh"];
console.log(info);

// Example 5
let Age: [number, number?];
Age = [16, 43];
console.log(Age);

// Example 6
let books: [String, String?];
books = ["selfheal", "powerful"];
console.log(books);

// Example 7
let allyears: [number, number, number];
allyears = [2001, 2002, 2003];
console.log(allyears);

// Example 8
let personInfo: [string, number];
personInfo = ["ravindra", 30];
console.log(personInfo);

// Example 9
let laptop: [string, number, boolean];
laptop = ["dell", 50000, true];
console.log(laptop);

// Example 10
let movie: [string, string, number];
movie = ["Akshay", "Comedy", 2009];
console.log(movie);

// Example 11
let employee: [number, string];
employee = [101, "Saurav"];
console.log(employee);

// Example 12
let locationInfo: [string, number];
locationInfo = ["Pune", 411014];
console.log(locationInfo);

// Example 13
let accountDetails: [string, number, boolean];
accountDetails = ["Savings", 40000, false];
console.log(accountDetails);

// Example 14
let mobileInfo: [string, number];
mobileInfo = ["Apple", 8];
console.log(mobileInfo);

// Example 15
let gameInfo: [string, number, string?];
gameInfo = ["Call of Duty", 2018, "Action"];
console.log(gameInfo);

// Example 16
let shop: [string, boolean];
shop = ["Electronics", true];
console.log(shop);

// Example 17
let productData: [string, number, number];
productData = ["Tablet", 1200, 10];
console.log(productData);

// Example 18
let marksInfo: [number, number, number];
marksInfo = [80, 70, 90];
console.log(marksInfo);

// Example 19
let bike: [string, number];
bike = ["Honda", 130000];
console.log(bike);

// Example 20
let studentData: [string, number, boolean];
studentData = ["Rahul", 18, true];
console.log(studentData);

// enum:

// Example 1
enum Direction {
  LEFT = "left",
  RIGHT = "right",
  TOP = "top",
  BOTTOM = "bottom",
}
function checkFunction(side: Direction) {
  if (side == Direction.LEFT) {
    console.log("Charater is move to Left side");
  } else if (side == Direction.RIGHT) {
    console.log("Charater is move to right side");
  } else if (side == Direction.TOP) {
    console.log("Charater is move to Top side");
  } else {
    console.log("Charater is move to bottom side");
  }
}

checkFunction(Direction.RIGHT);
checkFunction(Direction.LEFT);
checkFunction(Direction.TOP);
checkFunction(Direction.BOTTOM);

// Example 2
enum UserRole {
  ADMIN = "admin",
  CUSTOMER = "customer",
  SELLER = "seller",
}

function checkRole(role: UserRole) {
  if (role === UserRole.ADMIN) {
    console.log("Admin can manage everything");
  } else if (role === UserRole.CUSTOMER) {
    console.log("Customer can buy products");
  } else if (role === UserRole.SELLER) {
    console.log("Seller can upload products");
  }
}

checkRole(UserRole.ADMIN);
checkRole(UserRole.CUSTOMER);
checkRole(UserRole.SELLER);

// Example 3
enum Signal {
  RED = "red",
  YELLOW = "yellow",
  GREEN = "green",
}

function checkSignal(light: Signal) {
  if (light === Signal.RED) {
    console.log("Stop the vehicle");
  } else if (light === Signal.YELLOW) {
    console.log("Be ready");
  } else if (light === Signal.GREEN) {
    console.log("Go now");
  }
}

checkSignal(Signal.RED);
checkSignal(Signal.YELLOW);
checkSignal(Signal.GREEN);
