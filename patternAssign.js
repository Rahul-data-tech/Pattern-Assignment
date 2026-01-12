//Task 1 

for (let i = 1; i <= 4; i++) {
    let line = "";

    for (let j = 1; j<=4; j--) {
        line = line + "*";
    }

    console.log(line);
}


//print a write angle triangle



reverse

 for (let i = 1;i<=4; i++) {
    let line = "";

    for (let j = 1; j <= i; j++) {
        line = line + "*";
    }

    console.log(line);
}


for (let i = 1; i <= 4; i++) {
    let line = "";

    for (let j = 4; j >=i; j--) {
        line= line + "*  ";
    }

    console.log(line);
}





for (let i = 1; i <= 4; i++) {
    let line = "";

    // spaces
    for (let j = 1; j <= 4 - i; j++) {
        line = line + " ";
    }

    // stars
    for (let k = 1; k <= 2 * i - 1; k++) {
        line = line + "* ";
    }

    console.log(line);
}



let n = 4;

// upper pyramid
for (let i = 1; i <= n; i++) {
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
}

// lower inverted pyramid
// for (let i = n - 1; i >= 1; i--) {
//     console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
// }j

let rows = 5;

for (let i = 0; i < rows; i++) {
    let number = 1;
    let line = "";

    for (let j = 0; j <= i; j++) {
        line += number + " ";
        number = number * (i - j) / (j + 1);
    }

    console.log(line);
}


//task 5 print a diamond
function printDiamond(n) {

    for (let i = 1; i <= n; i++) {
        let spaces = " ".repeat(n - i);
        let stars = "* ".repeat(i);
        console.log(spaces + stars);
    }


    for (let i = n - 1; i >= 1; i--) {
        let spaces = " ".repeat(n - i);
        let stars = "* ".repeat(i);
        console.log(spaces + stars);
    }
}


//Task 6 number pyramid

function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let spaces = " ".repeat(n - i);
        let numbers = (i + " ").repeat(2 * i - 1);
        console.log(spaces + numbers);
    }
}


//task 7 pascal's triangle

function printPascalsTriangle(n) {
    let triangle = [];

    for (let i = 0; i < n; i++) {
        triangle[i] = [];
        triangle[i][0] = 1;

        for (let j = 1; j < i; j++) {
            triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
        }

        triangle[i][i] = 1;
        console.log(triangle[i].join(" "));
    }
}

//Task 8 Hallow square

function printHollowSquare(n) {
    for (let i = 1; i <= n; i++) {
        let line = "";

        for (let j = 1; j <= n; j++) {
            if (i === 1 || i === n || j === 1 || j === n) {
                line += "* ";
            } else {
                line += "  ";
            }
        }
        console.log(line);
    }
}


// Task 9 hourglass pattern

function printHourglass(n) {
    // upper half
    for (let i = n; i >= 1; i--) {
        let spaces = " ".repeat(n - i);
        let stars = "* ".repeat(2 * i - 1);
        console.log(spaces + stars);
    }

    // lower half
    for (let i = 2; i <= n; i++) {
        let spaces = " ".repeat(n - i);
        let stars = "* ".repeat(2 * i - 1);
        console.log(spaces + stars);
    }
}

//Task 10 zig-zag pattern

function printZigZag(n) {
    for (let i = 1; i <= 3; i++) {
        let line = "";

        for (let j = 1; j <= n; j++) {
            if ((i + j) % 4 === 0 || (i === 2 && j % 4 === 0)) {
                line += "* ";
            } else {
                line += "  ";
            }
        }
        console.log(line);
    }
}
