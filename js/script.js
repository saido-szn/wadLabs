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

if(true){
    let time="12:99";
    var day="Sabado";
    const year=2080;
}

console.log(time); // This will cause an error because 'time' is declared with 'let' and is block-scoped to the if statement.
console.log(day); // This will log "Sabado" because 'day' is declared with 'var' and is function-scoped, making it accessible outside the if statement.
console.log(year); // This will cause an error because 'year' is declared with 'const' and is block-scoped to the if statement.