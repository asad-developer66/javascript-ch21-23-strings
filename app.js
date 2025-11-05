

// CHAPTER 21-23






// Question 1:



// Take user input for first and last name and greet the user using full name.



// // Answer 

// let firstName = prompt("Enter your first name:");
// let lastName = prompt("Enter your last name:");
// let fullName = firstName + " " + lastName;
// alert("Hello, " + fullName + "!");




// Question 2:



// Take user input about favorite mobile phone model. Display its length.



// // Answer 

// let mobile = prompt("Enter your favorite mobile phone model:");
// document.write("My favorite phone is: " + mobile + "<br>");
// document.write("Length of string: " + mobile.length);





// Question 3:


// Find the index of letter “n” in “Pakistani”.


// // Answer 


// let word = "Pakistani";
// let index = word.indexOf("n");
// document.write("String: " + word + "<br>Index of 'n': " + index);



// Question 4:


// Find the last index of letter “l” in “Hello World”.


// // Answer 


// let text = "Hello World";
// let index = text.lastIndexOf("l");
// document.write("String: " + text + "<br>Last index of 'l': " + index);




// Question 5:



// Find the character at 3rd index in “Pakistani”.



// // Answer 


// let country = "Pakistani";
// let char = country.charAt(3);
// document.write("String: " + country + "<br>Character at index 3: " + char);




// Question 6:


// Convert any user input text to uppercase (Changing case).



// // Answer 



// let userInput = prompt("Enter any word:");
// document.write("User input: " + userInput + "<br>");
// document.write("Upper case: " + userInput.toUpperCase());



// Question 7:




// Convert user input to title case (first letter capital, rest small).



// // Answer 


// let text = prompt("Enter text:");
// let firstChar = text.slice(0, 1).toUpperCase();
// let remaining = text.slice(1).toLowerCase();
// let titleCase = firstChar + remaining;
// document.write("User input: " + text + "<br>Title case: " + titleCase);



// Question 8:



// Extract a specific part of string using .slice()

// // Answer 

// let word = "University of Karachi";
// let part = word.slice(0, 10);
// document.write("Original: " + word + "<br>Extracted part: " + part);







// Question 9:


// Find and display the segment (substring) of a given word.


// // Answer 

// let city = "Hyderabad";
// let segment = city.slice(0, 5);
// document.write("Word: " + city + "<br>Segment: " + segment);








// Question 10:


// Loop through a string and show each letter on a new line (for loop + string length).


// // Answer 

// let word = prompt("Enter a word:");
// for (let i = 0; i < word.length; i++) {
//   document.write(word[i] + "<br>");
// }











