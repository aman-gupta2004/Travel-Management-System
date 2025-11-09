// let a = ["bloom","micro","uber","google","chrome"];
// a.shift();
// a.splice(2,1,"ola");
// a.splice(4,0,"amazon");
// console.log(a,a.length);

// let a = ["bloom","micro","uber","google","chrome"];
// a.splice(0,5,"chrome","google");
// console.log(a);//for reverse array

// let a = ["bloom","micro","uber","google","chrome"];
// a.reverse();
// console.log(a);

let a = [1,2,3,4,5,6,7];
for(let i = 0, j = a.length - 1; i<j; i++, j--){
let temp = a[i];
a[i] = a[j];
a[j] = temp;
}
console.log(a);




