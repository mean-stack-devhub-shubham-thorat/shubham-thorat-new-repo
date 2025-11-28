// Example 1
function printValue(value) {
    if (typeof value === "number") {
        console.log("Number: " + value);
    }
    else if (typeof value === "string") {
        console.log("String: " + value);
    }
    else {
        console.log("Unknown type");
    }
}
printValue(30);
printValue("Hello");
printValue(false);
function getInfo(person) {
    if ("marks" in person) {
        console.log("Student:", person.name, "Marks:", person.marks);
    }
    else if ("salary" in person) {
        console.log("Teacher:", person.name, "Salary:", person.salary);
    }
    else {
        console.log("Unknown person");
    }
}
getInfo({ name: "Raju", marks: 89 });
function processPayment(pay) {
    if (pay.type == "Cash") {
        console.log("Cash payment received");
        console.log(pay.amount);
    }
    else if (pay.type == "Card") {
        console.log("Card payment received");
        console.log(pay.amount);
        console.log(pay.bank);
    }
    else {
        console.log("UPI payment received");
        console.log(pay.amount);
        console.log(pay.upiId);
    }
}
processPayment({ type: "Cash", amount: 5000 });
processPayment({ type: "Card", amount: 1200, bank: "SBI" });
processPayment({ type: "UPI", amount: 300, upiId: "shubha03@upi" });
function handleResponse(res) {
    if (res.status == "success") {
        console.log("Success:");
        console.log(res.data);
    }
    else if (res.status == "error") {
        console.log("Error:");
        console.log(res.message);
    }
    else {
        console.log("Pending...");
    }
}
handleResponse({ status: "success", data: "User data loaded" });
handleResponse({ status: "error", message: "Server not found" });
handleResponse({ status: "pending" });
var productData = {
    id: 1,
    name: "Smart Watch",
    price: 2000,
};
console.log(productData.id);
console.log(productData.name);
console.log(productData.price);
var responseData = {
    status: "success",
    message: "User created successfully",
};
console.log(responseData.status);
console.log(responseData.message);
var user = {
    username: "Sham",
    email: "sham@gmail.com",
    password: "564589",
};
console.log(user.username);
console.log(user.email);
console.log(user.password);
var teacherInfo = {
    name: "Ravindra",
    subject: "Science",
    salary: 38000,
};
console.log(teacherInfo.name);
console.log(teacherInfo.subject);
console.log(teacherInfo.salary);
var courseData = {
    courseName: "MEAN Stack Development",
    duration: 6,
    fees: 42000,
};
console.log(courseData.courseName);
console.log(courseData.duration);
console.log(courseData.fees);
