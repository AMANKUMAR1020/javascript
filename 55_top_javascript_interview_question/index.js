20
31
12
10
07

31

70
31
62


// console.log('aman')

// console.log(typeof BigInt)
// console.log(typeof Boolean)

// var greeting = "Hello, world";

// function sayHello(){
//     console.log(greeting)
// }
// sayHello();



// var x = 10;
// debugger;
// x = x + 1;
// debugger;
// console.log(x);



// console.log(10 == '10');
// console.log(10 === '10');



// let car = 'X';
// (()=>{
//     // let car = 'Z';
//     console.log(car);
// })()


// var car = 'X';
// let car= ''
// (()=>{
//     let car = 'Z';
//     console.log(car);
// })()


// (()=>{
//     console.log( 7 + '12');
//     console.log( '7' + 12);
// })()

// class A{
//     constructor(name){
//         this.name = name
//         console.log(this.name+" is created");
//     }
// }

// let a2 = new A("kunal");
// let a1 = new A("Pranav");

// console.log(typeof NaN)
// let  num1 = 3;
// console.log( isNaN(num1));

// let  num2 = "3";
// console.log( isNaN(num2));

// let  num3 = null; //undefined;
// console.log( isNaN(num3));



// let x = 10;
// function fun(val){
//     val = 20;
//     console.log("fun "+val);
// }
// fun(x);
// console.log(x);


// let obj = {name : "kunal"};

// function fun(o){
//     o.name = "shivam";
//     console.log(o.name);
// }

// fun(obj);
// console.log(obj.name);


//What Is an Immediately Invoked Function Expression in JavaScript?
// let count = (
//     (num)=>{
//         console.log("num " + num)
//     return (temp)=>{
//         console.log("temp " + temp)
//         return temp+num;
//     }
    
// })(2)(6)

// console.log(count)
// console.log(count)


// "use strict"
// let temp = 2;
// const temp = 2;

// const fun = ()=>{
//     const num = 12;
//     console.log(num);
// }
// fun();

// var num = 2;
// console.log(num);

// var num = 20;
// console.log(num);


// let num = new Array(1,2,3,4,5,6);

// function sum(num){
//     console.log(typeof num)
//     console.log(Array.isArray(num));
    
//     num.forEach(element => {
//         console.log(element)
//     }); 

//     return num.reduce((n,total)=> total += n, 0);
// }
// function opt(num=[], sum){
//     return sum(num);
// }

// console.log(opt(num, sum));


// const Person = {
//     name: 'Jhon',
//     greet : function (){
//         console.log(this.name);
//     }
// }

// let p = new Person({name:'kunal'});



//bind
// let person = {
//     name: 'Alice',
//     greet: function() {
//         console.log('Hello, ' + this.name);
//     }
// };
// let user = {
//     name : 'Bob',
//     greet: function(){
//         console.log('hi ' + this.name);
//     }
// }
// //person.greet();

// let greetFunc = person.greet;
// greetFunc(); // ❌ "Hello, undefined" because `this` is not bound to `person`

// let boundGreet = person.greet.bind(user);
// boundGreet(); // ✅ "Hello, Alice"


//What Are Closures in JavaScript?
// let fun1 = () => {
//     let cnt = 0;
//     const innerFun = ()=>{
//         console.log(cnt)
//     }
//     return innerFun();
// }

// console.log(fun1());

// A closure is created when a function:

// Is defined inside another function, and

// Accesses variables from the outer function's scope, even after the outer function has returned.

// function outer() {
//     let count = 0;

//     return function inner() {
//         count++;
//         console.log(count);
//     };
// }

// let counter = outer(); // `outer()` returns `inner`
// counter(); // 1
// counter(); // 2
// counter(); // 3


// A callback is a function that is passed to another function and gets executed after that function finishes its job.
// function fun1(name,callback){
//     console.log("this function will run first");
//     //callback(name);
//     //callback();
// }
// function fun2(name){
//     console.log("this function will run second");
//     console.log(name);
// }
// fun1('satya',fun2);


// function fun(){
//     setTimeout(()=>{
//         for(let i=0; i<3; i++){
//             console.log(i);
//         }
//     },1000)

//     for(let i=0; i<3; i++){
//     setTimeout(()=>{
//             console.log(i);
//         },1000)
//     }
// }
// fun();


// try{
//     if(10/0 == 0)
//         console.log("10 is divible by 0")
//     // else
//     //     console.log("10 is not divible by 0 sorry")
// }catch(e){
//     throw new Error(e.message);
// }


// try{
//     if(10/0 === null)
//         console.log("10 is divible by 0")
// }catch(e){
//     throw new Error(e.message);
// }


// let arr = new Array(100).fill(0)

// function fun(n){
//     if(n === 1 || n === 2)
//         return n;
//     if(arr[n] !== 0)
//         return arr[n];
//     arr[n] =  Math.max(arr[n], fun(n-1) * fun(n-2)); 
//     return arr[n];
// }
// console.log(fun(4));
// console.log(fun(5));





//Constructor
// function Person(name, age){
//     this.name = name;
//     this.age = age;
//     console.log(this);
// }

// let p1 = new Person('rahul',23);
// let p2 = new Person('ayush',32);
// // console.log(p1)
// // console.log(p2)

// null is an assignment value that represents no value or an empty value, 
// while undefined is a variable that has been declared but not assigned a value.
// let y = null;
// console.log(y)

// let x;
// console.log(x);



//Prototypes are a mechanism used by JavaScript objects for inheritance.
//Every JavaScript object has a prototype, which provides properties and methods 
//that can be accessed by that object.

// let obj1 = {name : 'sravan' , age : 12};
// let obj2 = Object.assign({}, obj1);
// let obj3 = { ...obj1};

// console.log(obj1)
// console.log(obj2)
// console.log(obj3)











// Intermediate JavaScript Concepts
// 28. What Are Arrow Functions in JavaScript?
// Arrow functions are a concise syntax for writing JavaScript functions. 
// They have a more compact syntax compared to traditional function
//  expressions and inherit the this value from their surrounding scope.


//let , var and const
// let x = 12;
// x = 10;
// console.log(x);

// const y = 12;
// // y = 10;
// console.log(y);

// var z = 12;
// var z = 10;
// console.log(z)



//Promises in JavaScript are objects that represent the eventual 
//completion (or failure) of an asynchronous operation, and its resulting 
//value.





// function fun(){
//     console.log(x);
// }

// var x = 10;
// fun();


// console.log(1 + '2');
// console.log(1 - '2');


// let v = 12;
// let w = v;
// w += 1;
// console.log(v);
// console.log(w);

// let x = {a : 'a'}
// let y = x;
// y.a = 'b';
// console.log(x)


// let x = 3
// (function(x){
//     console.log(x)
// })(x)

// "use strict"
// let name = "abc";
// var name = "def";
// console.log(name)

// function doSomething() {
//     console.log(this);
//   }
     
//   doSomething();

// let ob1 = {
//     name : "a",
//     fun : function(msg){
//         console.log(this.name)
//         console.log(msg)
//     }
// }

// let ob2 = { name : "b"}

// ob1.fun.call(ob2, "bye bye");



// let ob1 = {
//     name : "a",
//     fun : function(msg){
//         console.log(this.name)
//         console.log(msg)
//     }
// }

// let ob2 = { name : "b"}

// ob1.fun.apply(ob2, ["bye bye"]);




// let ob1 = {
//     name : "a",
//     fun : function(msg){
//         console.log(this.name)
//         console.log(msg)
//     }
// }

// let ob2 = { name : "b"}

// const val = ob1.fun.bind(ob2, "bye bye");

// val();


let test1 = /name/;
let text = " name thename namethe thenametha";
console.log(test1.test(text))

let num = test1.exec(text)
console.log(num);
console.log(num[1]);