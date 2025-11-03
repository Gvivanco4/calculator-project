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
let currentNumber = "";

calculatorBtns.forEach((button) => {
    button.addEventListener("click", () => {
        
        if (button.textContent === "=") {

            if(arr.length < 1) {
                currentNumber = "";
                arr = []
                mainScreenNumber.textContent = 0;
                queueScreenNumber.textContent = null;
                return;
            }

            arr.push(+currentNumber)
            currentNumber = "";
            console.log(arr);
            arr.push(operate(arr, oper));
            console.log(arr);

        } else if (operators.includes(button.textContent)) {

            if(currentNumber !== "") {
                arr.push(+currentNumber)
            }

            console.log(arr);
            oper = button.textContent;
            currentNumber = "";
            mainScreenNumber.textContent = oper;

            
            
            
            

            

        } else if (numbers.includes(+button.textContent)) {
            
            currentNumber += button.textContent;
            
            mainScreenNumber.textContent = currentNumber;

            


        } else if (button.textContent === "AC") {
            currentNumber = "";
            arr = []
            mainScreenNumber.textContent = 0;
            queueScreenNumber.textContent = null;

        } else if (button.textContent === "C") {
            currentNumber = "";
            mainScreenNumber.textContent = 0;
            queueScreenNumber.textContent = null;     
        }

    })
    
})




// Operate function
function operate (numbers, operatorSign) {

    let result = 0;

    if (operatorSign === "+") {
        result = add(numbers);
    } else if (operatorSign === "-") {
        result = substract(numbers)
    } else if (operatorSign === "x") {
        result = multiplication(numbers);
    } else {
        result = division(numbers);
    }

        mainScreenNumber.textContent = result

        if (arr.length === 2) {
            queueScreenNumber.textContent = numbers[0] + operatorSign + numbers [1];
        } else if(arr.length > 2) {
            queueScreenNumber.textContent = numbers[arr.length - 2] + operatorSign + numbers[arr.length - 1];
        }

        return result;
    }


// Add operator function

function add (numbers) {
    
    let c = 0;

    for (let i = 1; i < numbers.length; i++)
    
    if (numbers.length === 2) {
    c = numbers[0] + numbers[1];
    
    } else {
    c = numbers[i-1] + numbers[i]
    }
    
    return c;
}

//Substract

function substract (numbers) {
     let c = 0;

    for (let i = 1; i < numbers.length; i++)
    
    if (numbers.length === 2) {
    c = numbers[0] - numbers[1];
    
    } else {
    c = numbers[i-1] - numbers[i]
    }
    
    return c;
}

// Multiplication

function multiplication (numbers) {
     let c = 0;

    for (let i = 1; i < numbers.length; i++)
    
    if (numbers.length === 2) {
    c = numbers[0] * numbers[1];
    
    } else {
    c = numbers[i-1] * numbers[i]
    }
    
    return c;
}

// Division

function division (numbers) {
    let c = 0;

    for (let i = 1; i < numbers.length; i++)
    
    if (numbers.length === 2) {
    c = numbers[0] / numbers[1];
    
    } else {
    c = numbers[i-1] / numbers[i]
    }
    
    return c;
}

