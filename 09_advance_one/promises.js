const promiseOne = new Promise(function(resolve, reject){
    //Do an async task
    // DB calls, cryptography, network
    setTimeout(function(){
        console.log('Async task is compelete');
        resolve()
    }, 1000)
})
// "JavaScript is single-threaded and executes code using the Call Stack. Synchronous code runs directly on the Call Stack. Asynchronous operations like setTimeout, fetch, and DOM events are handled by Web APIs. Once completed, their callbacks are placed into queues. Promise callbacks go to the Microtask Queue, while timer and event callbacks go to the Task Queue. The Event Loop continuously checks whether the Call Stack is empty. It first executes all Microtasks, then processes callbacks from the Task Queue. This is why Promise callbacks execute before setTimeout callbacks, even if the timeout is 0 ms."
// JavaScript
//      │
//      ▼
// setTimeout(callback, 1000)
//      │
//      ▼
// Web API starts a 1000 ms timer
//      │
//      ▼
// 1000 ms completed?
//      │
//      ├── No → Keep waiting
//      │
//      └── Yes
//            │
//            ▼
// Put callback into Task Queue
//            │
//            ▼
// Event Loop checks:
// "Is Call Stack empty?"
//            │
//            ├── No → Wait
//            │
//            └── Yes
//                  │
//                  ▼
// Move callback to Call Stack
//                  │
//                  ▼
// JS Engine executes callback

//...........
///*
// ==========================
// JavaScript Runtime
// ==========================

// JavaScript is only a programming language.
// It cannot perform tasks like:
// - Waiting (timers)
// - Network requests
// - Mouse/Keyboard events
// - Accessing files
// - Manipulating the DOM

// These features are provided by the environment where JavaScript runs.

// -------------------------------------------------
// 1. Browser Environment
// -------------------------------------------------

// Browser = V8 JS Engine + Web APIs

// Web APIs are browser-provided features such as:
// - setTimeout()
// - setInterval()
// - fetch()
// - document
// - window
// - addEventListener()
// - Mouse Events
// - Keyboard Events
// - localStorage

// Example:
// document.addEventListener("click", callback)

// The browser detects the mouse click,
// not JavaScript.

// After the event occurs, the browser places
// the callback into the Task Queue.
// The Event Loop later moves it to the Call Stack,
// where JavaScript executes it.

// -------------------------------------------------
// 2. Node.js Environment
// -------------------------------------------------

// Node.js also runs JavaScript using the V8 engine,
// but there is NO browser.

// Therefore there are NO Web APIs like:
// - document
// - window
// - Mouse Events
// - Keyboard Events

// Instead, Node provides its own APIs:
// - setTimeout()
// - fs (File System)
// - http
// - process
// - Buffer

// These are called Node APIs.

// Node uses libuv to handle asynchronous operations.

// -------------------------------------------------
// setTimeout Flow
// -------------------------------------------------

// JavaScript
//       │
//       ▼
// setTimeout(callback, 1000)
//       │
//       ▼
// Environment starts timer
// (Browser Web API / Node Timer API)
//       │
//       ▼
// Timer finishes
//       │
//       ▼
// Callback placed into Task Queue
//       │
//       ▼
// Event Loop waits until Call Stack is empty
//       │
//       ▼
// Moves callback to Call Stack
//       │
//       ▼
// JavaScript executes the callback

// NOTE:
// The environment (Browser or Node) NEVER executes
// the callback.
// It only waits for the async task to finish and
// places the callback into the queue.
// JavaScript always executes the callback.
// */


//........................
//........Call Stack — Runs First...........
// - All synchronous code
// - Function calls
// - executor in new Promise()

//........Microtask Queue — Runs 2nd...............
// - .then()
// - .catch()
// - .finally()
// - await (after async resolves)
// - queueMicrotask()

//........Task Queue — Runs Last...................
// - setTimeout()
// - setInterval()
// - setImmediate() (Node.js only)
// - I/O events (click, keypress, etc.)
// - requestAnimationFrame() (Browser only)
// - fetch() (after response is received)


// ............flow ot it ================
// 1. Executor runs (SYNC)
// 2. setTimeout seen → passed to Web API
// 3. .then() registers (SYNC) → waits for resolve()
// 4. Call Stack EMPTY
// 5. 1000ms later → setTimeout callback runs
// 6. resolve() called → .then() moves to Microtask Queue
// 7. Call Stack EMPTY again
// 8. .then() runs from Microtask Queue

// 0ms → setTimeout given to Web API
//       Web API starts 1000ms timer
//       IMMEDIATELY in background ✅
      
//       Meanwhile Call Stack keeps running...
//       .then() registers...
//       Call Stack becomes empty...
      
// 1000ms → Timer DONE in Web API
//        → callback pushed to Task Queue
       
//        NOW Event Loop checks:
//        "Is Call Stack empty?" ✅
//        → picks callback from Task Queue
//        → pushes to Call Stack

// Till resolve() is called
// .then() just SITS and WAITS

// It does NOT go to any queue
// until resolve() is called!

promiseOne.then(function(){
    console.log("Promise consumed");
})

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    }, 1000)

}).then(function(){
    console.log("Async 2 resolved");
})

const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "Chai", email: "chai@example.com"})
    }, 1000)
})

promiseThree.then(function(user){
    //here user is come from resolve 
    console.log(user);
})

const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "hitesh", password: "123"})
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000)
})

 promiseFour
 .then((user) => {
    console.log(user);
    return user.username
}).then((username) => {
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally(() => console.log("The promise is either resolved or rejected"))



const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

// PROMISE                    ASYNC/AWAIT
// ───────                    ───────────
// new Promise()          =   async function
// resolve(value)         =   return value
// reject(error)          =   throw error
// .then()                =   await
// .catch()               =   try/catch

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// fetch("https://api.example.com/users/999")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error(`HTTP Error: ${response.status}`);
//     }
//     return response.json();
//   })
//   .catch((error) => {
//     console.log(error.message);
//   });
// FROM FETCH IF 404 come it will come as a response and not as an error, so we have to check the response.ok property to see if the request was successful or not. If it is false, we can throw an error to be caught in the catch block.


// promise.all
// yes this is also available, kuch reading aap b kro.

// const p1 = Promise.resolve("Apple");
// const p2 = Promise.reject("Network Error");
// const p3 = Promise.resolve("Mango");

// Promise.all([p1, p2, p3])
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// Promise.all([
//   fetch("/user"),
//   fetch("/posts"),
//   fetch("/comments")
// ])
// .then((responses) => {
//   console.log("Everything loaded!");
// })
// .catch((err) => {
//   console.log("Something failed:", err);
// });

// Global Execution Context (GEC)

// ├── Creates memory for variables & functions
// ├── Executes global code line by line
// ├── Creates Function Execution Contexts when functions are called
// └── Stays on the call stack until the program finishes