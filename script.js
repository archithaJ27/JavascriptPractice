// String
let color = "Yellow";
let lastName = "Johnson";
//Number
let x=2;
let y=2.3;
//boolean
let a=true;
let b=false;
//Object
const obj={name:"harshi",id:123,age:22}

console.log(obj);
console.log(obj.name);
console.log(obj.id);
console.log(obj.age);
const Array=['mahi','rakhi','harshi','sreeja'];
console.log(Array[0]);

// Symbol
const p = Symbol();
const q = Symbol();
console.log(p==q);
//Operators
console.log(typeof(obj));

//Date object using new key word
let date=new Date(20-11-2026);
console.log(date);
//conditionals
let c=20;
let text = "i'm major"
if(c<18){
console.log(text);
}
else{
    console.log("im minor");
}

//nested if
let age = 16;
let country = "USA";
let t = "You can Not drive!";

if (country == "USA") {
  if (age >= 16) {
    console.log("You can drive!");
  }
  else{
    console.log("you cannot drive")
  }
}
//switch
let myage=20;
let input= (myage<18)?"adult":"major";
console.log(input);

//SWitch
switch (new Date().getDay()) {
  case 0:
  day="Sunday";
  break;
  case 1:
  day="Monday";
  break;
  case 2:
  day="Tuesday";
  break;
  case 3:
  day="Wednesday";
  break;
  case 4:
  day="Thursday";
  break;
  case 5:
  day="Friday";
  break;
  case 6:
  day="Saturday";

}
  console.log(day);
  //Boolean
  let m=5;
  console.log(m==6);
  console.log(m!=6);
  console.log(m!=6);
  console.log("-------------Boolean--------------------");

  //Logical
 console.log("-----------------Logical--------------");
  let d=7;
  let f=10;
  console.log(d<10&&f>8);
  console.log(d<6&&f>12);
  console.log(d<8||f>8);
  console.log(d<6||f>12);


  //Loops-----------------------------------------------------------------------------
  console.log("-------------------Loops--------------------");
//For loop
let g=10;
for(let j=0;j<=g;j++){
console.log(j);
}
console.log("-----------------for loops for arrays---------------");
  //For loop for Arrays
  let arrays=[1,2,3,4,5,6,7];
  for(let i=0;i<=arrays.length;i++){
    console.log(i);
    console.log(arrays[i]);
   
  }

  //While------------------------------------
  console.log("-----------------------While loops---------------------")
let h=7;
  while(h<10){
console.log(h);
h++;
  }
console.log("--------------------------Do while loop-------------------------------")
  let k=10;
  do{
   console.log(`my name is architha my age is ${k}`);
    k++;
  }
  while(k<=15);

  //Break---------------------------
  console.log("-----------------------Break statements-------------------------")
  let l=10;
  for(let m=0;m<=l;m++){
    if(m===7){
      //break stops the loops where the condition is true
      break; 
    }
    console.log(`the number ${m} breaked`);
    
  }

   //Continue---------------------------
  console.log("-----------------------Continue statements-------------------------")
  let n=10;
  for(let o=0;o<=n;o++){
    if(o===7){

      //continue skips the continue shich is true continues next iterations and before iterations
      continue; 
    }
    //document.writr("-----------------") prints the js output directly on the web page
    console.log(`the number ${o} continues`);
    
  }







  //Strings
  console.log("------------------------strings---------------------------")
  let string="1234567890";
  // let s="let
  // myage
  // name
  // this
  // ";
  console.log(string);
  console.log(string.length);
console.log("Strings are \"immortal\".");
console.log("Strings are \"immortal.");
//--------------------------------------
// string templates
let r=`My name is "Architha Janjirala"`;
console.log(r);
//-----------------------------
let s=`my 
name
is 
"Harshitha"
my 
age 
is
'22' `
console.log(s);

//------------------------------------------------
let user="Harshitha";
let admin="Archi@123"
console.log(`login credentials ${user},${admin}`);

//----------------------------------
console.log("----------------for loops in strings----------------------")
let header="My String templates";
const texts=["loops","conditionls","operators"];
let te=`<h2>${header}</h2>`;
console.log(te);
console.log(`<ul>`)
for(const x of texts){
  console.log(`<li>${x}</li>`);
}
console.log(`</ul>`)
const Strings = "String Are Immortal ";
const str="in languages";
console.log(Strings.charAt(12));
console.log(Strings.charCodeAt(7));
console.log(Strings.codePointAt(7));
console.log(Strings.concat(Strings+str));
console.log(Strings.at(15));
console.log(str.toUpperCase());
console.log(Strings.toLowerCase());
console.log(Strings.slice(12,14));
console.log(Strings[0]);
//cancat-----------------------

text = "Hello".concat(" ", "World!");
console.log(text);
console.log("------------------cancat----------------------------");
let tex = "Apple, Banana, Kiwi";
let part = tex.slice(7, 13);
console.log(part);

//WellFormed
let tes = "Hello world \uD800";
console.log(tes.toWellFormed());
//trim--------------------------
let tsx = "        Hello World!           ";
console.log('------------------trim---------------------')
console.log(tsx.trim());
let tsx1= "        Hello World!           s      ";
console.log(tsx1.trimStart());
console.log(tsx1.trimEnd());

//------------padStart()--------------
let pad="10";
console.log("padStart");
console.log(pad.padStart(10,"0"));
//------------padStart()--------------
let pad1="5";
console.log("padStart");
console.log(pad1.padEnd(4,"0"));



//------------------toString using padstart-----------
let numb = 5;
let numb1 = numb.toString();
console.log(numb1.padStart(4,"0"));

//--------------------repeat--------------------
console.log("----------------repeat()----------------------")
let repeat = "harshitha ";
let count = 5;

for(let i=1;i<=count-1;i++){
console.log(repeat.repeat(i));
}
count++;
console.log(count);

let v1="please visit my home";
console.log(v1.replace("my home","myfriend's home"));

let v2="A mischievous labo dog and a goofy dog were best friends until a dispute over their master's attention drove a wedge between them, leading to an enduring rivalry"
console.log(v2.replaceAll("dog" ,"cat"));
let v3="I love cats. Cats are very easy to love. Cats are very popular"
console.log(v3.replaceAll(/Cats/g,"Dogs"));
console.log(v3.replaceAll(/cats/g,"dogs"));

//----------------------console.log---------------------------------------------
let v4="my name is harshitha name"
console.log(v4.indexOf("name"));
console.log(v4.lastIndexOf("name"));

//--------------------Search---------------
let v5="The rain in SPAIN stays mainly in the plain"
console.log(v5.search("/ain/g"));



//----------------match----------------------
let v6="harshitha rakesh mahesh harshitha"
console.log(v6.match("sh"));
console.log(v6.matchAll("h"));

//-------------------------include-----------------
console.log("-------------------------include----------------------------")
let v7="hello World!, My name is harshitha janjirala"
console.log(v7.includes("hello"));
console.log(v7.includes("harchitha",12));
//------------------------startsWith() & endsWith()----------------
console.log("--------------------------startsWith()--------------------------")
let v8="hello World!, My name is harshitha janjirala"
console.log(v8.startsWith("m"));
console.log(v8.startsWith("hello"));
//-----------------------------------
let v9="hello World!, My name is harshitha janjirala"
console.log(v9.endsWith("a"));
console.log(v9.valueOf())
