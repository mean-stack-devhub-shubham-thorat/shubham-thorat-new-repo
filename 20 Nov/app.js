// Array 
// Ex 1
var array;
array = [10, 20, 30];
console.log(array);
// Ex 2
var userName;
userName = ["sai", "rahul", "kunal", "pavan"];
console.log(userName);
// Ex 3
var isPass;
isPass = [true, false];
console.log(isPass);
// Ex 4
var userages;
userages = [231, 312];
console.log(userages);
// Ex 5
var names;
names = ["salman", "ravi"];
console.log(names);
// Ex 6
var studentName;
names = ["shankar", "rohit", "amit"];
console.log(names);
// Ex 7
var className;
className = ["divA", "divB", "divD", "divC"];
console.log(className);
// Ex 8
var college;
college = [
    "bhonsala military college",
    "k.k wagh college",
    "gokhale education society",
];
console.log(college);
// Ex 9
var city;
city = ["pune", "nashik"];
console.log(city);
// Ex 10
var cityPincode;
cityPincode = [411014, 411021, 410021, 458941];
console.log(cityPincode);
// Ex 11
var fruits;
fruits = ["apple", "mango", "banana", "chickoo", "guava", "pineapple"];
console.log(fruits);
// Ex 12
var marks;
marks = [50, 60, 70, 90, 80, 100];
console.log(marks);
// Ex 13
var products;
products = ["watch", "mobile", "tv", "refrigerator", "washing machine"];
console.log(marks);
// Ex 14
var rollNo;
rollNo = [1, 2, 3, 4, 5, 6, 8, 7, 9];
console.log(rollNo);
// Ex 15
var subjects;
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
var countries;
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
var prices;
prices = [100, 200, 300, 400, 500, 600];
console.log(prices);
// Ex 18
var ageLimitForPlayer;
ageLimitForPlayer = [15, 18, 16, 17, 19, 20];
console.log(ageLimitForPlayer);
// Ex 19
var votelimit;
votelimit = [18, 19, 20, 30, 40, 50, 60];
console.log(votelimit);
// Ex 20
var voteOrNo;
voteOrNo = [true, false, false];
console.log(voteOrNo);
// Multidimensional Array
// Ex 1
var matrix;
matrix = [
    ["A1", "A2", "A3"],
    ["B1", "B2", "B3"],
    ["C1", "C2", "C3"],
];
console.log(matrix[1][1]); // B2
//  Ex 2
var years;
years = [
    [2011, 2012, 2013],
    [2014, 2015, 2016],
    [2017, 2018, 2019],
];
console.log(years[0][0]);
console.log(years[1][1]);
console.log(years[2][2]);
// Ex 3
var animal;
animal = [
    ["dog", "cat", "rabbit"],
    ["cow", "sheep", "rat"],
    ["goat", "lion", "wolf"],
];
console.log(animal[0][1]);
console.log(animal[2][0]);
console.log(animal[1][1]);
// Ex 4
var age;
age = [
    [18, 19, 20],
    [21, 22, 23],
    [24, 25, 26],
];
console.log(age[2][1]);
console.log(age[0][2]);
// Ex 5
var bird;
bird = [
    ["pigeon", "hen", "sparrow"],
    ["peacock", "falcon", "duck"],
    ["hummingbird", "eagle", "owl"],
];
console.log(bird[0][2]);
console.log(bird[1][2]);
// Ex 6
var pricePool;
pricePool = [
    [1001, 2001, 3001],
    [4001, 5001, 6001],
    [7001, 8001, 9001],
];
console.log(pricePool[2][2]);
console.log(pricePool[0][0]);
// Ex 7
var food;
food = [
    ["pizza", "burger", "pasta"],
    ["fries", "pavbhaji", "maggi"],
];
console.log(food[0][2]);
console.log(food[1][0]);
// Tuple
var userInfo;
userInfo = ["samar", 24, true];
console.log(userInfo);
// Example 1
var userages1;
userages1 = [26, 26];
console.log(userages1);
// Example 2
var user;
user = ["ravi", 22];
console.log(user);
// Example 4
var info;
info = ["shubham", 100, "dinesh"];
console.log(info);
// Example 5
var Age;
Age = [16, 43];
console.log(Age);
// Example 6
var books;
books = ["selfheal", "powerful"];
console.log(books);
// Example 7
var allyears;
allyears = [2001, 2002, 2003];
console.log(allyears);
// Example 8
var personInfo;
personInfo = ["ravindra", 30];
console.log(personInfo);
// Example 9
var laptop;
laptop = ["dell", 50000, true];
console.log(laptop);
// Example 10
var movie;
movie = ["Akshay", "Comedy", 2009];
console.log(movie);
// Example 11
var employee;
employee = [101, "Saurav"];
console.log(employee);
// Example 12
var locationInfo;
locationInfo = ["Pune", 411014];
console.log(locationInfo);
// Example 13
var accountDetails;
accountDetails = ["Savings", 40000, false];
console.log(accountDetails);
// Example 14
var mobileInfo;
mobileInfo = ["Apple", 8];
console.log(mobileInfo);
// Example 15
var gameInfo;
gameInfo = ["Call of Duty", 2018, "Action"];
console.log(gameInfo);
// Example 16
var shop;
shop = ["Electronics", true];
console.log(shop);
// Example 17
var productData;
productData = ["Tablet", 1200, 10];
console.log(productData);
// Example 18
var marksInfo;
marksInfo = [80, 70, 90];
console.log(marksInfo);
// Example 19
var bike;
bike = ["Honda", 130000];
console.log(bike);
// Example 20
var studentData;
studentData = ["Rahul", 18, true];
console.log(studentData);
// enum:
// Example 1
var Direction;
(function (Direction) {
    Direction["LEFT"] = "left";
    Direction["RIGHT"] = "right";
    Direction["TOP"] = "top";
    Direction["BOTTOM"] = "bottom";
})(Direction || (Direction = {}));
function checkFunction(side) {
    if (side == Direction.LEFT) {
        console.log("Charater is move to Left side");
    }
    else if (side == Direction.RIGHT) {
        console.log("Charater is move to right side");
    }
    else if (side == Direction.TOP) {
        console.log("Charater is move to Top side");
    }
    else {
        console.log("Charater is move to bottom side");
    }
}
checkFunction(Direction.RIGHT);
checkFunction(Direction.LEFT);
checkFunction(Direction.TOP);
checkFunction(Direction.BOTTOM);
// Example 2
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "admin";
    UserRole["CUSTOMER"] = "customer";
    UserRole["SELLER"] = "seller";
})(UserRole || (UserRole = {}));
function checkRole(role) {
    if (role === UserRole.ADMIN) {
        console.log("Admin can manage everything");
    }
    else if (role === UserRole.CUSTOMER) {
        console.log("Customer can buy products");
    }
    else if (role === UserRole.SELLER) {
        console.log("Seller can upload products");
    }
}
checkRole(UserRole.ADMIN);
checkRole(UserRole.CUSTOMER);
checkRole(UserRole.SELLER);
// Example 3
var Signal;
(function (Signal) {
    Signal["RED"] = "red";
    Signal["YELLOW"] = "yellow";
    Signal["GREEN"] = "green";
})(Signal || (Signal = {}));
function checkSignal(light) {
    if (light === Signal.RED) {
        console.log("Stop the vehicle");
    }
    else if (light === Signal.YELLOW) {
        console.log("Be ready");
    }
    else if (light === Signal.GREEN) {
        console.log("Go now");
    }
}
checkSignal(Signal.RED);
checkSignal(Signal.YELLOW);
checkSignal(Signal.GREEN);
