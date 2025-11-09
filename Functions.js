// function mycomment(msg)  //defination---Parameter
// {
//     console.log(msg);
// }
// mycomment("this is my first program");   //function call/invoked --- argument

// function OnetoN(n){
//     for(i=1;i<=n;i++)
//     {
//         console.log(i);
//     }
// } 
// OnetoN(6)

// function aman(a,b){
//     console.log(a*a*a + Math.abs(b*b*b));  //for positive value used math.abs
// }
// aman(2,-3);

// function sum(a,b)
// {
      
//     console.log('addition of two no. is',a+b);
// }sum(2,2);
// sum(2,4);


// //WE WILL APPLY THIS METHOD ONLY
// function sum(a,b)
// {   
//    return a + b;   // very imp FUNCTION DOES NOT PRINT AFTER RETURN VALUE E.G: CONSOLE.LOG("AMAN") IT IS NOT PRINT
// }
// let result = sum(1,2);
// console.log(result);


function portfolio(username){
    if(!username){                        // very imp:- ! = use for opposite/not equal to
        console.log("please enter the username");
        return
    }
    else{
        return `${username} just logged in`;
    }
}
console.log(portfolio("aman"));





