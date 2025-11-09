// let Marvel = ["thor","spiderman,superman"];
// let Human = ["aman","vishal","deepak"];
// heroes = Marvel.concat(Human);
// console.log(heroes);
// console.log(heroes.slice(1,4));  //for print idx 1 to 3 only

//  let Marvel = ["thor","spiderman,superman","aman","ak"];
//  Marvel.splice(2,1,101,201); //imp concept (startidx,del ele,add ele)
//  console.log(Marvel);

let Marvel = ["thor","spiderman,superman"];
let Human = ["aman","vishal","deepak"];
heroes = {...Marvel,...Human};
console.log(heroes);