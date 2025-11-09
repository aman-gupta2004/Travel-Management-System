let x = {
    name:"Aman",   //name,age,...this are known as key value
    age:20,
    Percentage:80,
    'is Married': "unmarried"
}
//   console.log(x['age']);
// x[age] = 22;
// console.log(x['age']);
for (const key in x) {
        console.log(x[key]);
}
     
