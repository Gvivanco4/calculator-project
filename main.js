// Global variables

const calculatorBtns = document.querySelectorAll(".element");
const mainScreenNumber = document.querySelector(".main.number");
const queueScreenNumber = document.querySelector(".queue.number");

let a = 0;
let b = 0;
let oper = ""
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
const operators = ["+", "-", "/", "x"]

// Get the number through event listener

let arr = [];

calculatorBtns.forEach((button) => {
    button.addEventListener("click", () => {
        
        if (button.textContent === "=" || button.textContent === "C") {

            operate(arr, oper)
            arr.length = [];
            console.log(arr);

        } else if (operators.includes(button.textContent)) {
            
            oper = button.textContent;
            console.log(oper);

            queueScreenNumber.textContent = arr[0] + oper;

        } else if (numbers.includes(+button.textContent)) {

            arr.push(+button.textContent)
            console.log(arr);

            mainScreenNumber.textContent = button.textContent;

        } else if (button.textContent === "AC") {
            mainScreenNumber.textContent = 0;
            queueScreenNumber.textContent = null;
        } 

    })
    
})




// Operate function
function operate (numbers, operatorSign) {
    
    if (operatorSign === "+") {
        mainScreenNumber.textContent = add(numbers)
        queueScreenNumber.textContent = numbers[0] + oper + numbers [1];
    } else if (operatorSign === "-") {
        mainScreenNumber.textContent = substract(numbers)
        queueScreenNumber.textContent = numbers[0] + oper + numbers [1];
    } else if (operatorSign === "x") {
        mainScreenNumber.textContent = multiplication(numbers)
        queueScreenNumber.textContent = numbers[0] + oper + numbers [1];
    } else {
        mainScreenNumber.textContent = division(numbers)
        queueScreenNumber.textContent = numbers[0] + oper + numbers [1];
    }

    }


// Add operator function

function add (numbers) {
    let c = numbers[0] + numbers[1];
    return c;
}

//Substract

function substract (numbers) {
    let c = numbers[0] - numbers[1];
    return c;
}

// Multiplication

function multiplication (numbers) {
    let c = numbers[0] * numbers[1];
    return c;
}

// Division

function division (numbers) {
    let c = numbers[0] / numbers[1];
    return c;
}

