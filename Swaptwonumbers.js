console.log("Hello, World!");
let a = 10
let b = 20
let c 
console.log("Before")
console.log("a :",a)
console.log("b :",b)
c = b;
b= a;
a= c;
console.log("After")
console.log("a :",a)
console.log("b :",b)
// without using 3rd valriable

b= a+b;
a= b-a;
b= b-a;
console.log("without using 3rd variable")
console.log("a :",a)
console.log("b :",b)