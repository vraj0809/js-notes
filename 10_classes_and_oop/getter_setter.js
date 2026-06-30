class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);

// in get and set constuructor is if assign value so get set give error so you have to use different variable name in get and set method. like here i used _email and _password for that.
// may be this is solve race condition problem.

// may be this _ ia for private variable but in js there is no private variable concept. so we use _ to indicate that this is private variable. but it is not private variable. it is just a convention.
// may be now es2022 # use for private so ai during notes make sure this part 