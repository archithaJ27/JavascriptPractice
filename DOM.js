    alert("This page is for DOM ");
    function runDOM() {
            // 1. Change text
            document.getElementById("msg").innerText = "Text changed using DOM!";

            // 2. Change CSS
            document.getElementById("msg").style.color = "blue";
            document.getElementById("msg").style.backgroundColor = "yellow";
            document.getElementById("msg").style.fontWeight = "bold";

            // 3. Add new element dynamically
            let newPara = document.createElement("p");
            newPara.innerText = "This paragraph was added using JavaScript!";
            newPara.style.color = "green";
            document.body.appendChild(newPara);

            // 4. Show output in webpage
            document.getElementById("result1").innerHTML = "Page Title: " + document.title;
            document.getElementById("result2").innerHTML = "URL: " + location.href;
            document.getElementById("result3").innerHTML = "Hostname: " + location.hostname;

            // 5. Console outputs 
            console.log("You clicked the button!");
            console.log("Title:", document.title);
            console.log("URL:", location.href);
            console.log("Hostname:", location.hostname);
            console.log("DOM updated successfully!");
    }
//-------------------------------------------------------------
             function changeText() {
            document.getElementById("heading").innerText = "Text Changed Successfully!";
        }

        function changeCSS() {
            document.getElementById("box").style.backgroundColor = "yellow";
            document.getElementById("box").style.color = "blue";
            document.getElementById("box").style.fontSize = "20px";
        }

        function addElement() {
            let p = document.createElement("p");
            p.innerText = "I am a new dynamic paragraph!";
            document.body.appendChild(p);
        }

        function showOutput() {
            document.getElementById("output").innerText = "This text is shown using JavaScript!";

    
        }

        function showConsole() {
            console.log("This is a console message!");
        }
        //-----------------------------------
         // Task 6
        function changeImage() {
            document.getElementById("myImg").src =
            "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQgY7XeS7V6PylF5dIJVjGlqpFiMDqdCwcjWoU4MmNYh-0O0f4AeR3LSJ4dMzyJ1HOPX3ionicVnlvxWMWeQtS26FXfcGHSyNUaI_AXhHls3RtO0qGy_TB9rRnO9gXDwKKBIckHEibs5k0&s=19";
        }

        // Task 7
        function hideText() {
            document.getElementById("text").style.display = "none";
        }
        function showText() {
            document.getElementById("text").style.display = "block";
        }

        // Task 8
        function removeElement() {
            document.getElementById("removeMe").remove();
        }


        // Task 9
        function readInput() {
            let value = document.getElementById("userInput").value;
            document.getElementById("displayInput").innerText = 
            "You typed: " + value;
        }

        // Task 10
        function changeAll() {
    let items = document.getElementsByClassName("item");

    let fruits = ["apple", "banana", "orange"];  // values for each index

    for (let i = 0; i < items.length; i++) {
        items[i].style.color = "blue";
        items[i].innerText = fruits[i];   // assign each fruit
    }
}
        
   