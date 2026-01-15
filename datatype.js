// let, var, const

// var
// function scoped,can be redeclared, reassigned, Hoisting
// value need not to be initialised or declared  before using it

// let
// Block-scoped({within these}), No redeclaration, Can reassign, Hoisting
// value must be initialised or declared variable before using it

// const
// Block-scoped, No redeclaration, No reassign, Hoisting
// if we declare object or array with const we can change them like const obj = {a:1}; abj.a = 2; --> is correct

// primitive data types/value types
// string, Number, Boolean, Undefined, NULL

// static languages (c++, java) -- like if we once declare the type as int or string etc we cant change the type of that variable again
// dynamic language (javaScript) -- we can change the type of the variable over time and usage

// string
let x = "darshan";
console.log(x)
console.log(typeof(x))

// number

let y = 2
console.log(y)
console.log(typeof(y))

let y1 = 25.54
console.log(y1)
console.log(typeof(y1))

// boolean

let z = true
console.log(z)
console.log(typeof(z))

// undefined

let k;
console.log(k)
console.log(typeof(k))
k = 24.4
console.log(k)
console.log(typeof(k))

