// Immediately Invoked Function Expressions (IIFE)
//........ asking for this 
// here for example 2 js file we add in 1 file and then we run that file then both file will
//  run and if we have same variable name in both file then it will create problem because both 
// variable will be in global scope so to avoid this problem we use IIFE

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')

