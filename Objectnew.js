// // const regularuser = {
// //     "email id": "amangupta@gmail.com",
// //     age:20,
// //     newuser: {
// //         firstname: "aman",
// //         lastname: "gupta",
// //     }   
// // }
// // console.log(regularuser.newuser.firstname);

// obj1 = {
//     1:"a",   2:"b"
// }
// obj2 = {
//     4:"m",   5:"n"
// }
// const obj3 = Object.assign(obj1,obj2); // for combine two object value
// console.log(obj3);


// another method to combine
obj1 = {
    1:"a",   2:"b"
}
obj2 = {
    4:"m",   5:"n"
}
const obj3={...obj1,...obj2};
console.log(obj3);