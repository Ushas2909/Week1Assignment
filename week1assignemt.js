{function isOddOrEven(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

let num = 8;
let output = isOddOrEven(num);
console.log(output);

num = 7;
output = isOddOrEven(num);
console.log(output);

//------------//

function stringindicating(number) {
    if (number > 0) {
        return "Positive";
    } else if (number < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

num = 8;
output = stringindicating(num);
console.log(output);

num = -150;
output = stringindicating(num);
console.log(output);

num = 0;
output = stringindicating(num);
console.log(output);
}

//-----//

function squaresInReverseOrder(number) {
    for (let i = 10; i >= 1; i--) {
        console.log(i*i);
        
    }
}

squaresInReverseOrder(10)

//------//

function launchBrowser(browserName) {
    if (browserName === "chrome") {
        console.log("Chrome Browser");
    } else {
        console.log("Other Browser");
    }
}

launchBrowser("chrome");
launchBrowser("firefox");
launchBrowser("Safari");