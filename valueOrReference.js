// value assigning here not reference

let x = 20;
let y = x;
x = 50;

console.log(x);
console.log(y);
// as value is being assigned for value/data type the value will not be changed in future as is doesnt have reference

// here value is not assigned instead reference

let details = {
    name : "darshan",
    age : 20,
    college : "BMSIT"
};


let newDetails = details;
details.name = "darshan gowda";

console.log(details.name);
console.log(newDetails.name);
// As the reference is being assigned here, we get the changes due to address assignment
