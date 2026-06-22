//let age=20;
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

/* Javascript arrays (related)*/
const scores=[45,56,67,67,78];

//Accessing array elements (array_name[index])
//78
console.log(scores[4]);
//56
console.log(scores[1]);
//67
console.log(scores[2]);
//67
console.log(scores[3]);
//45
console.log(scores[0]);

let student_names =["omondi","wafula","kiprotich","nyambane","toipan"];
//Print out Kiprotich on the console window
console.log(student_names[2]);

let governors= [
    [47,"Johnson Sakaja"],
    [1,"Abdulswammad Sherrif"],
    [21,"Irungu Kang'ata"]
];

//The governor of county number 1 is Abdulswammad sherrif
console.log("The governor of county number ",governors[1][0],"is",governors[1][1]);

//map (perform an operation on each element)
let doubled =scores.map(x=>x*2);//multiply each score by 2
console.log(doubled);

//Properties
//The class has j Students 
console.log("The class has ", student_names.length, "students");
//Kenya has b governors
console.log("Kenya has",governors.length,"Governors");

//for in
for(let index in scores){
    console.log(scores[index]);
}
//for of
for(let score of scores){
    console.log(score)
}
//for each
scores.forEach(function(score){
    console.log("Score: ",score);
});

const student={
    name: "Alice",
    age: 20,
    passed: true,
    grade: 'A',
    "admission number": 221412,
    course: "BBIT",
    group: "2A",
    attendance: function(){
        this.attendance +=1;
    }
};

//Accessing items
//Student Name
console.log("My name is ", student.name,"From ",student["admission number"]," university");

//a method in the object
//student.addAttendance();//add attendance by 1
//console.log(student.attendance);

//array of objects
let bbit_2b_students= [
    {adm: 223251,name: "Blessing"},
    {adm: 192977,name: "Ryan"},
    {adm: 222024,name: "Ambrose"},
    {adm: 220941,name: "Neema"},
];

//Print out the names of all students of bbit 2b using a loop
bbit_2b_students.forEach(function(student){
    console.log(student.name);
});
//@TODO :Show looping objects using for in and for of loops
//Getting keys for objects as an array
console.log(Object.keys(student)); // This will return an array of the keys in the student object
console.log(Object.values(student)); // This will return an array of the values in the student object
console.log(Object.entries(student)); // This will return an array of key-value pairs in the student object

/*DOM - Document Object Model*/
console.log(document); // This will log the entire HTML document object to the console

//Elements on our page(variables)
const heading = document.querySelector("#mainheading");
console.log(heading);
//const previewImage = document.querySelector("img");
//console.log(previewImage);
const aboutSection = document.getElementById('about');
console.log(aboutSection);
//Returns All the sections
const allSections = document.querySelectorAll('section');
console.log(allSections);
const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);

//getting an element
let aboutParagraph = document.querySelector("#about p");

//Change its text
aboutParagraph.textContent = "Text Changed";
aboutParagraph.style.color ="red";

//document for width color changing less than 600


// setting/setter - updating the page from js
const previewImage= document.querySelector("img");
console.log(previewImage);

//via the DOM
previewImage.setAttribute("title","New Title of Image");
previewImage.setAttribute("alt","New alternate text from image");
console.log(previewImage.alt);
console.log(previewImage.title);

//Event Handling- Events(user events - click,key events, scroll)

//get the element of interest - button with an id of changeTeextBtn
let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText = document.querySelector("#demoText");

//We are handling the click event for the button with an id of ChangetextBtn
changeTextBtn.addEventListener("click",function(event){
    console.log("Someone clicked me!!!!!!!!!!!!!!!!!!!");
    demoText.textContent= "I have changed";
    demoText.style.color= "red";
    demoText.style.fontsize ="16px";
    
});

//Use case 2
let highlightSectionBtn = document.querySelector("#highlightSectionsBtn");
highlightSectionBtn.addEventListener("click",function(event){
    document.querySelector("section#about").classList.toggle("section-highlight");
    //highlight all the sections
    //document.querySelector("section").classList.toggle("section-highlight"):
    document.querySelectorAll("section").forEach(function(event){
        event.classList.toggle("section-highlight");
    });
});

//get the textbox with id nameInput
document.querySelector("#nameInput").addEventListener("input",function(event){

    document.querySelector("#nameOutput").textContent="Hello"+ " "+ document.querySelector("#nameInput").value + "!";
});

//Case 4- Character counter
let gtaCommentTextArea = document.querySelector("#commentInput");
let charCountParagraph = document.querySelector("#charCount");

//gtaCommentTextArea.addEventListener("Input",doSomething(event){});
//gtaCommentTextArea.addEventListener("Input",function(e){});
gtaCommentTextArea.addEventListener("input",function(e){
    //Code goes here (The execution when event happens)
    //console.log("typing...");

    //count number of characters
    let numberOfChars = gtaCommentTextArea.value.length;
    //console.log("Number of Characters: ",numberOfChars);

    //prevent user from typing past 60 characters
    if(numberOfChars>=60){
        //prevent default behaviour of event
        e.preventDefault();
        gtaCommentTextArea.readOnly = true;
    }else{
     //update the paragraph
    charCountParagraph.textContent = "Characters: "+numberOfChars;
    }

    //number of words
});

//case 5-keyboard events
//the event listener
let keyOutputParagraph = document.querySelector("#keyOutput");
document.addEventListener("keydown",function(event){
    //updating the paragraph
    keyOutputParagraph.textContent = "You pressed: "+ event.key;
});

//case 6 - todo list,wish list
let wishListInput = document.querySelector("#wishlistInput");
let wishListButton = document.querySelector("#wishlistForm Button");
//<ul></ul>
let wishListItems = document.querySelector("#wishlistItems");

wishListButton.addEventListener("click",function(event){
    //prevent form from being submitted
    event.preventDefault();
    //read whatever is in wish list input
    let wishListInputValue = wishListInput.value;
    console.log(wishListInputValue);

    //update the list if the wishListInputValue 
    // difference between != Null and " "
    if(wishListInputValue != " "){
        console.log(wishListInputValue);
        let li = document.createElement("li");
        let button = document.createElement("button");
        button.textContent = "Delete";
        li.textContent = wishListInputValue;
        li.appendChild(button);

        //we append the list to the ul
        wishListItems.appendChild(li);

        //finally we clear what the user typed in te input field
        wishListInput.value = "";
    }
})