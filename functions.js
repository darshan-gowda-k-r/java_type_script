// we keep calling the functions again and again
// write once call as many times you want
// Execution Context
// 1.memory phase -- memory is allocated for variables , functions
// 2.code phase -- thread of execution

// before we executing the code phase memory will be allocated to variables and the functions
// Hoisting --> able to access variables and functions before actually initialising them
// JavaScript stores the FULL function during memory-phase, but stores only the NAME of a var variable without its value. 

createCourse("reactNative");
console.log(a);

function createCourse(cName)
{
    console.log('Creating '+cName);
}
createCourse('.NET');
var a = 10;
console.log(a);
createCourse('ios');
