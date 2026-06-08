//et age=20;
//var course="BBIT";
//const university="Strathmore";

//Redeclareing a variable
//let age=22; causes an error because 'age' is declared with 'let' and cannot be redeclared in the same scope.
//var course="BCOM"; ca
//const university="Riara";

//Reassigning a Variable
//age=22; // This is valid because 'age' is declared with 'let' and can be reassigned.
///course="BCOM"; // This is valid because 'course' is declared with 'var' and can be reassigned.
//university="Riara"; causes an error because 'university' is declared with 'const' and cannot be reassigned.

//if(true){
    //let time="12:99";
    //var day="Sabado";
    //const year=2080;
//}
//console.log(time); // This will cause an error because 'time' is declared with 'let' and is block-scoped to the if statement.
//console.log(day); // This will log "Sabado" because 'day' is declared with 'var' and is function-scoped, making it accessible outside the if statement.
//console.log(year); // This will cause an error because 'year' is declared with 'const' and is block-scoped to the if statement.

/**
 * A funct5ion that calcultes the area of a rectangle
 * @param{int} height
 * @param{int} width
 * @returns{int} area of a rectangle
 */
//Function Definition
function calculateArea(height, width){
    if(height==null){
        console.log("Height is missing");
    }
    else if(width==null){
        console.log("Width is missing");
    }
    else{
    let area= height * width;
    return area;
    }
    //console.log("Function Calculating area");
    //alert("Function called/Executed");
}
//return a value is NOT PRINTING OUT
//execution - called
console.log(calculateArea(5, 10)); // A function call output is 50
console.log(calculateArea(5));//One output width is missing
console.log(calculateArea());

//Function Expression
const add= function add(number_1, number_2){
    return number_1 + number_2;
}
console.log(add(4,2));

//Arrow Function
const multiply= (x,y) => x*y;
console.log(multiply(4,2));