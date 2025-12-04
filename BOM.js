// // Important BOM Objects

// // window

// // document (DOM, but inside window)

// // location

// // history

// // navigator

// // screen

// // Everything in BOM starts from the window object.


// //-----------------window object-----------------
// console.log("-------------------------window object--------------------");
// console.log(window.innerWidth); // Width of browser window
// console.log(window.innerHeight); // Height of browser window
// console.log(window.open());

// console.log("--------------------------window alert message------------------");
// //window.alert("Welcome!");


// console.log("----------------------location object------------------")
// // https://www.w3schools.com/js/js_number_methods.asp

// //console.log(location.href);   // Full URL(https://www.w3schools.com/js/js_number_methods.asp)

// //console.log(location.hostname); // Domain name(www.w3schools.com)

// //console.log(location.pathname); // File path (/js/js_number_methods.asp)

// //console.log("----------------------history object--------------------------");
// // Controls browser history (forward/backward).
// //history.back();    // Go to previous page
// //history.forward(); // Go to next page

// console.log("------------------navigator object-----------------")
// //Gives information about the browser.

// console.log(navigator.userAgent);  // Browser info
// console.log(navigator.language);   // Browser language


// console.log("----------------------screen object---------------------");
// console.log(screen.width);
// console.log(screen.height);
//---------------Window Object---------
let w = window.innerHeight;
let h = window.innerWidth;

console.log(`${h}, ${w}`);

let win;

function openWin() {
    win = window.open("https://google.com", "", "width=400,height=300");
}

function moveWin() {
    win.moveTo(200, 200);
}

function resizeWin() {
    win.resizeTo(600, 400);
}

function closeWin() {
    win.close();
}
