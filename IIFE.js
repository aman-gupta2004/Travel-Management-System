// NAME IIFE
(function chai(){
console.log(`DB connected`)
} )();

// UNNAME IIFE 
((name) => {
    console.log(`DB connected  to ${name}`);
    
})("aman")