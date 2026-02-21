let studentName = "Arun";
let marks = 85;

console.log("--- Student Report ---");

// Step 1: Check if marks are valid (Validation)
if (marks < 0 || marks > 100) {
    console.log("Error: Marks must be between 0 and 100.");
}

// Step 2: Assign Grades (Decision Making)
else if (marks >= 90) {
    console.log(studentName + " got Grade A");
} 

else if (marks >= 50) {
    console.log(studentName + " passed with Grade B");
} 

else {
    console.log(studentName + " has Failed");
}