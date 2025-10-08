let clickCount = 0;
let numberDisplay = document.getElementById("number");
let button = document.getElementById("btn");

button.addEventListener("click", () => {
    clickCount++;

    
    if (clickCount % 2 === 0) {
        let randomNum = Math.floor(Math.random() * 100) + 1;
        numberDisplay.textContent = randomNum;
    }
    
    else {
        console.log("Stopped changing on odd click!");
    }
});
