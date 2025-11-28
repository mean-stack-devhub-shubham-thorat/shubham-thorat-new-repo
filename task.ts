// Example 1
function printValue(value: any) {
  if (typeof value === "number") {
    console.log("Number: " + value);
  } else if (typeof value === "string") {
    console.log("String: " + value);
  } else {
    console.log("Unknown type");
  }
}

printValue(30);
printValue("Hello");
printValue(false);

// Example 2
interface Student {
  name: string;
  marks: number;
}

interface Teacher {
  name: string;
  salary: number;
}

function getInfo(person: Student | Teacher) {
  if ("marks" in person) {
    console.log("Student:", person.name, "Marks:", person.marks);
  } else if ("salary" in person) {
    console.log("Teacher:", person.name, "Salary:", person.salary);
  } else {
    console.log("Unknown person");
  }
}

getInfo({ name: "Raju", marks: 89 });
// getInfo({ name: "Aditya", salary: 50000 });

// Example 3
// Method 1
// type paymentFailed = { status: "failed", error: string};
// type paymentPending = { status: "pending"};
// type paymentSuccess = { status: "success"; transactionId: string; amt:number };
// type payment = paymentFailed | paymentPending | paymentSuccess;
// function checkPayment(pay: payment){
//   if (pay.status == "failed"){
//     console.log("payment failed due to some reason");
//     console.log(pay.error);
//   }else if (pay.status == "pending"){
//     console.log("payment in processing");
//   } else {
//     console.log("Payment is successful");
//     console.log(pay.transactionId);
//     console.log(pay.amt);
//   }
// }
// checkPayment({status: "failed", error: "Payment failed due to bank server is down"});
// checkPayment({status: "pending"});
// checkPayment({status: "success", transactionId: "xyz324", amt:30000 });

// Method 2
type paymentCash = { type: "Cash"; amount: number };
type paymentCard = { type: "Card"; amount: number; bank: string };
type paymentUpi = { type: "UPI"; amount: number; upiId: string };

type payment = paymentCash | paymentCard | paymentUpi;

function processPayment(pay: payment) {
  if (pay.type == "Cash") {
    console.log("Cash payment received");
    console.log(pay.amount);
  } else if (pay.type == "Card") {
    console.log("Card payment received");
    console.log(pay.amount);
    console.log(pay.bank);
  } else {
    console.log("UPI payment received");
    console.log(pay.amount);
    console.log(pay.upiId);
  }
}

processPayment({ type: "Cash", amount: 5000 });
processPayment({ type: "Card", amount: 1200, bank: "SBI" });
processPayment({ type: "UPI", amount: 300, upiId: "shubha03@upi" });

// Example 4
type Success = { status: "success"; data: string };
type ErrorResponse = { status: "error"; message: string };
type Loading = { status: "pending" };

type ApiResponse = Success | ErrorResponse | Loading;

function handleResponse(res: ApiResponse) {
  if (res.status == "success") {
    console.log("Success:");
    console.log(res.data);
  } else if (res.status == "error") {
    console.log("Error:");
    console.log(res.message);
  } else {
    console.log("Pending...");
  }
}

handleResponse({ status: "success", data: "User data loaded" });
handleResponse({ status: "error", message: "Server not found" });
handleResponse({ status: "pending" });

// Example 5
// Product Interface
interface Product {
  id: number;
  name: string;
  price: number;
}

let productData: Product = {
  id: 1,
  name: "Smart Watch",
  price: 2000,
};

console.log(productData.id);
console.log(productData.name);
console.log(productData.price);

// UserResponse Interface
interface UserResponse {
  status: string;
  message: string;
}

let responseData: UserResponse = {
  status: "success",
  message: "User created successfully",
};

console.log(responseData.status);
console.log(responseData.message);

// saveUser Interface
interface saveUser {
  username: string;
  email: string;
  password: string;
}

let user: saveUser = {
  username: "Sham",
  email: "sham@gmail.com",
  password: "564589",
};

console.log(user.username);
console.log(user.email);
console.log(user.password);

// Teacher Interface
interface Teacher {
  name: string;
  subject: string;
  salary: number;
}

let teacherInfo: Teacher = {
  name: "Ravindra",
  subject: "Science",
  salary: 38000,
};

console.log(teacherInfo.name);
console.log(teacherInfo.subject);
console.log(teacherInfo.salary);

// Course Interface
interface Course {
  courseName: string;
  duration: number;
  fees: number;
}

let courseData: Course = {
  courseName: "MEAN Stack Development",
  duration: 6,
  fees: 42000,
};

console.log(courseData.courseName);
console.log(courseData.duration);
console.log(courseData.fees);
