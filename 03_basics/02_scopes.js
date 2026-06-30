//var c = 300
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a);
    
}



// console.log(a);
// console.log(b);
// console.log(c);


function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

     two()

}

// one()
//we can remember like child forcefully access icecream from parent but parent can't access ice cream from child for function but for variable it is opposite parent can access icecream from child but child can't access icecream from parent for variable
// .............this part may know as closure in js but it is not closure because closure is 
// .......when we return a function from another function and then we can use the inner function 
// .........outside of the outer function but here we are not returning any function from outer function so it is not closure
if (true) {
    const username = "hitesh"
    if (username === "hitesh") {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website);
}

// console.log(username);


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}



addTwo(5)
//...................this is hoisting concept
const addTwo = function(num){
    return num + 2
}

//Global Execution Context (GEC) is the first environment JavaScript creates when your program starts running.
// Global Execution Context
// ├── Memory Phase
// │   ├── a
// │   ├── b
// │   ├── add()
// │   └── result
// │
// └── Execution Phase
//     ├── a = 10
//     ├── b = 20
//     ├── add() called
//     └── result = 30

//..............must check how js run codes 

// let val1 = 5;
// let val2 = 10;

// function add(num1, num2) {
//     let total = num1 + num2;
//     return total;
// }

// let result = add(val1, val2);
// let result2 = add(10, 2);


/*
1. Global Execution Context is created.

Memory Phase:
- val1, val2 variables are allocated.
- add() function is stored completely in memory.

Execution Phase:
- val1 = 5
- val2 = 10

When add(val1, val2) is called:
- JS first finds values of val1 and val2 from Global Scope.
- So add(val1, val2) becomes add(5, 10).

New Function Execution Context is created.

Function Memory:
- num1 = 5    // receives first argument
- num2 = 10   // receives second argument
- total = undefined

Function Execution:
- total = num1 + num2 = 15
- return 15

Function Context is removed from Call Stack.
Returned value is stored in result.

Important:
- val1 and val2 remain in Global Scope.
- num1 and num2 are local to the function.
- Parameters receive VALUES, not variable names.
*/