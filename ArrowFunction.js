const user = {
    name:"ram",
    age:"21",
    welcome:function() {
console.log(`${this.name}, welcome to website`);
    }
}
    user.welcome();
user.name = "sam";
user.welcome();

//arrow func. syntax: () => () 


// const addtonumber = (num1, num2) => (num1 + num2)
// console.log(addtonumber(2,3));

//  const addtonumber = (num1, num2) => ({username:"aman",age:"20"})
//  console.log(addtonumber(2,3));



