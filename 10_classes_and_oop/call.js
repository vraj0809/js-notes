function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}

function createUser(username, email, password){
    SetUsername.call(this, username)
   
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);

// here in call stack 

// global then createUser then SetUsername so set user work but after work it will remove from call stack so it is run but not pass value to createUser so to pass value to createUser we use call method and pass this keyword to it so that it will refer to the createUser object and set username will work and set username to chai object.