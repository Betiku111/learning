"use strict"
//document.write(2+3);
//alart(3+6);
//const btn = document.getElementById('btn');
//btn.addEventListener("click", function(){
   // alert("Hello World")
//});
/*const ageButton = document.getElementById("age");

    ageButton.addEventListener("click", function() {
      const age = prompt("How old are you?");
      
      // Convert input to a number
      const ageNumber = Number(age);

      if (ageNumber > 20) {
        alert("You are welcome!");
      } else if (ageNumber < 20) {
        alert("You are too young. Try again later!");
      } else {
        alert("Nice! You are exactly 20 years old.");
      }
    });*/
   /* const school = 'student Age';

function student() {
   const age = school + " is " + 12;
   console.log(age);
}

student();*/

// function

//const CalArea = function(radius){
//  let pi=3.14
//return pi * radius**2
//};
//const area=CalArea(3);
//console.log(area);

//arrow function
/*const CalArea = (radius)=> { let pi=3.14 
   return pi* radius**2;
}
const area=CalArea(4); console.log(area);*/

/*const call = ( Name,time)=>{
   return `good moring ${Name} sorry it is ${time} `

}
let Name= 'Taye';
let greet= call(Name, 'evening');
console.log(greet)*/
/*const sum = function () {

  const age = () => {
    return 23;
  };

  return 1 + 1 + age();
};

console.log(sum());*/
/*let user = {
  name: "Taye",
  car: 'toyota',
  greet: function () {
    console.log("Hello " + this.name +""+ this.car);
  }
};

user.greet()*/

/*const person =()=>{
const human = new Object({ 
  name:"taye",
   age:"33", 
   school:"fedpolel",
 car : {
    type:"benx",
    color:"blue",
    speed:'fast',
   },
   speak: function (){
   return this.name+" is "+this.school.toUpperCase()+" and " +this.depertment.toUpperCase();

   }
  });
  
   human.depertment= "com sci";
   
   console.log(human.speak());
   console.log(human.car.speed)
} 
person();

const human = { 
  name:"taye",
   age:"33", 
   school:"fedpolel",
};
let text="";
for(let x in human){
  text += human[x] +  "";
};
console.log(text)*/
/*const human = { 
  "name of my father":"taye",
   age:"33", 
   school:"fedpolel",
};
let clone ={};
clone.name="tunde";
Object.assign(clone,{name:'femi'});

for (let key in human){
  
  console.log(key);
  console.log(human)
  console.log(clone.name);
};*/

/*const myarray= Object.values(human);
let text = myarray.toString();
console.log(text);*/

/*(let user ={
  name:"betiku",
  "other name": "Taye",
  discipline: "web developer"
};
let man = Object.create(user)
  man.firstName ="tunde";


let  greet = function (hello){
 console.log(hello, this.name, this.discipline, this.firstName);
}
user.greet = greet;
user.greet("Hello");'*/
/*function person(first, Last, School,age){
this.firstName=  first,
this.LastName= Last,
this.School = School,
this.age = age
}
person.prototype.nationality = "Nigeria";
const myself = new person('Taye', 'Betiku', 'Fedpolel', '21');
console.log ('my Name is ' + myself.LastName + "" + "And my country is " + myself.nationality);*/

// Create a person Object
/*const person = {
  fullName: function(city,country) {
    return this.firstName + " " + this.lastName+ "," + city + "," + country;
  }
}

// Create a person1 Object
const person1 = {
  firstName:"John",
  lastName: "Doe"
}

// Create a person2 Object
const person2 = {
  firstName:"Mary",
  lastName: "Doe"
}

// Use fullName of person on person1
let names = person.fullName.apply(person1,["isolo",'nigeria']); 
let second = person.fullName.call(person2,"isolo",'nigeria'); 
console.log(names);
console.log(second);*/
//callback function
/*function calculator(result){
  console.log(result)
}
function CalculateSum(num1,num2,print){
  const sum = num1+num2
  print(sum)

}
CalculateSum(12,56,calculator);*/ 
/*function Hello(late,goodbye){
  console.log("hello dear".toUpperCase())
late(goodbye)

}
function late(){
console.log('hoo am late','plesa goodbye')
}
Hello(late);*/
//ASYNC
/*console.log(1)
console.log(2)
setTimeout(()=>{
  console.log('hello World');
},2000);
console.log(3)
console.log(4)*/
//make request
/*const getTodo = (resource) => {
  return new Promise((resolve, reject) => {

    const request = new XMLHttpRequest();

    request.addEventListener('readystatechange', () => {
      if (request.readyState === 4 && request.status === 200) {
        const data = JSON.parse(request.responseText);
        resolve(data);
      } else if (request.readyState === 4) {
        reject('error getting data');
      }
    });

    request.open('GET', resource);
    request.send();
  });
};

getTodo('tope.json')
  .then(data => {
    console.log('promise 1 resolved', data);
    return getTodo('taye.json')
  }).then(data =>{
    console.log('promise 2 resolved',data);
    return getTodo('tou.json')
  }).then(data=>{
    console.log('promise 3 solved', data);
  })
  .catch(err => {
    console.log('promise rejected', err);
  });*/

 
// use callback
/*getTodo('taye.json', (err,data)=>{
console.log('callback fired')
  console.log (err,data)
    if (err){
   console.log(err)
  }
else{ console.log(data)

}
});
getTodo('tolu.json', (err,data)=>{

console.log(data)

}
);
getTodo('tope.json', (err,data)=>{

console.log(data)

}
);
console.log(4);
console.log(5);*/
//using promise
//const getSomething = () =>{
 // return new Promise((resolve, reject) => {
    //resolve('some data');
   // reject('some error')
 // })
//}
/*getSomething().then((data)=>{
  console.log(data)
}, (err)=>{
  console.log(err)
});*/
/*getSomething().then((data)=>{
  console.log(data)
}).catch (err=>{
  console.log(err);
})*/

// //fetch api 
// fetch('https://api.adviceslip.com/advice').then((response)=>{
//  console.log('resolved',response)
// return response.json();
// }).then(data =>{
//   console.log(data);
// }).catch((err)=>{
// console.log('rejected',err)
// })
 //asyns & await

//  const getTodo = async ()=>{
//   const response = await fetch('tolu.json');
//   if (response.status !==200){
//     throw new Error('cannot fetch the data');
    
//   }
//   const data = await response.json();
// return data;
//  };
//  getTodo()
//  .then(data => console.log('resolved',data))
//  .catch(err => console.log('rejected',err.message));
//  function getweather(){
//   return new Promise( function(resolve,reject) {
//    resolve('sunny')
//   })
//   reject('unable to recive data')
//  }

// const promise = getweather()
// promise.then ((data)=>{
//   console.log(data)
// }

// )
// fetch("https://api.adviceslip.com/advice")
//   .then(res => res.json())
//   .then(data => console.log(data))
//   .catch(err => console.error(err));

// DATATYPES


// document.addEventListener("DOMContentLoaded", () => {
//   string();
// });

// const string = async () => {
//   myString();
// };

// const myString = () => {
//   const say = "Hello how was ur 'your father' knefjlnelkj";

//   const el = document.getElementById("say");
//   if (!el) {
//     console.error("Element with id 'say' not found");
//     return;
//   }

//   el.innerHTML = say.toUpperCase();

//   let sayElo = `you are welcome ${say.toUpperCase()}`;
//   console.log(sayElo);

//   let length = sayElo.length;
//   console.log(length);

//   if (say.toUpperCase() === sayElo.replace("you are welcome ", "")) {
//     console.log("you are good");
//   } else {
//     console.log("you are wrong");
//   }
// };



// const string = async ()=>{


// let myString =()=>{
//  const say = (' Hello how was ur \'your father\'knefjlnelkj');
//  console.log( say.toUpperCase().trim());
// // let dec = 1.4575
// // console.log(dec.toFixed(3));
// let sayElo = new String( ` you are welcome ${say.toUpperCase()}`);
// console.log(sayElo);
// let lenght = sayElo.length;
// //string method 
// console.log(lenght)
// if (say == sayElo){
//   console.log(`you are good`)
// }
// else{
//   console.log(`you are wrong`)
// }
// }
// myString()};
// string();
// //DATE & TIME
// const date = new Date('2024-03-12T13:00:00Z');
// console.log(date);

// DOM
// //document.body.style.backgroundColor='red';
//  const Time = document.getElementById('time').innerHTML= Date()
//  function sayHi() {
//   alert("Hello");
// }

// // global functions are methods of the global object:
// window.sayHi();
// const bacCol = ()=>{
// document.body.style.backgroundColor= '';
// setTimeout(()=> document.body.style.backgroundColor='red',3000);
// }
// bacCol();
// let multiplication2 = function(){
//    for (let i=1; i<=12; i++){
//     console.log("2 * " + i + "=" +(2*i));
//    }
// }
// console.log("mutlipucation table 5")

// multiplication2();

// let multiplication5 = function(){
//    for (let i=0; i<=12; i++){
//     console.log("5* " + i + "=" +(5*i));
//    }
// }
// multiplication5();
// function canMarry(geno1, geno2) {
//   if (geno1 === "SS" || geno2 === "SS") {
//     return "you can't marry";
//   }
//   if (geno1 === "AS" && geno2 === "AS") {
//     return "you can't marry";
//   }
//   return "you can marry";
// }

// console.log(canMarry("AA", "AS"));
// console.log(canMarry("AS", "AS"));
// // console.log(canMarry("AA", "SS"));

// document.getElementById("btn").onclick = () => {
//   document.getElementById("Demo").innerHTML = "Hello World";
// };

// const btn =document.getElementById("btns");
// const button=()=>{
//  document.getElementById("page").innerHTML="Welcome"
// }
// btn.addEventListener("click", button)
// document.body.style.backgroundColor="red"
// setTimeout(()=> document.body.style.backgroundColor="",3000);



// let date = (new Date().getHours() <18) ?
//   document.getElementById("demo").innerHTML = "Good day!": document.getElementById("demo").innerHTML ="Good morning"

// for(let i=1; i<7; i++){
//   console.log(i)
// }
// let i= 1
// while(i<10){
//   console.log(i)
//   i++;

// }
// const Today = Temporal.Now.plainDateISO();
// const btn =document.getElementById("btns");
// btn.addEventListener("click", ()=>{
//   const tomorrow = Today.add({days:1})
//   document.getElementById("demo").innerHTML= `Tomorrow Date is ${tomorrow}`
// })
// const duration = new Temporal.Duration(3,4,1,5,5)
// document.getElementById("page").innerHTML= `the duration is ${duration.toString()} <br> ${duration.years}`;

// const duration = Temporal.Duration.from({hours:3, minutes:20})
// document.getElementById("page").innerHTML= duration
// const d2 = duration.add({hours:3, minutes:40})
// document.getElementById("demo").innerHTML= d2.hours
// const instant = Temporal.Now
// console.log(instant.toString())
// let timestamp = Date.now();
// console.log(timestamp.toString())
// const names= [ "tunde", "arre","ayomde"];
// names [0] ='TUMISE'
// let size= names.length
// let text = "<ol>"
// for (let i = 0; i<size; i++){
//   text+=
//    "<li>" + names[i]+"</li>";
// }
// text+= "</ol>"
//  document.getElementById('demo').innerHTML=text ;
// document.getElementById(demo).innerHTML= window.confirm("ARE YOU SURES")
// let greeting = function(greeter, gretee){
// return greeter +":" +'how are you doing '+gretee
// }
// let greeter = "Tunde"
// document.getElementById("demo").innerHTML=greeting(greeter,"Ayo");
// let ComAge=(question,yes,no)=>{
//  if(confirm(question  ) ) yes()
//   else no();
// }
// let isYES =()=>{
//   alert("you are welcom" )
// }
// let isNO =()=>{
//   alert("sorry come back next try you are under age")
// }
// document.getElementById("demo").innerHTML=ComAge("are you older than 18", isYES, isNO);
// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 50,
//   fullname: function(){
//  return `my name is ${this.firstName } ${this.lastName }  `
//  }};
//  document.getElementById("demo").innerHTML=person.fullname().toUpperCase();
class MyStory {
  constructor(name, height, color, school, classRoom) {
    this.name = name;
    this.height = height;
    this.color = color;
    this.school = school;
    this.classRoom = classRoom;
  }

  myPort() {
    console.log("Name:", this.name);
    console.log("Height:", this.height);
    console.log("Color:", this.color);
    console.log("School:", this.school);
    console.log("Classroom:", this.classRoom);
  }
}
const student = new MyStory(
  "Taye",
  "5.8ft",
  "Black",
  "ABC Secondary School",
  "SS3"
);

student.myPort();