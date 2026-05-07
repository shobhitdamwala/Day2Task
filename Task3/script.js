// let data = ["shobhit","jack","jones","adams"];

// for(let i = 0 ; i < data.length ; i++){
//     console.log(data[i]);
// }

let students = [
  {name: "Rahul", marks: 80},
  {name: "Amit", marks: 45},
  {name: "Neha", marks: 90}
];

function checkResult(student){
    for(let i = 0 ; i < student.length ; i++){
        if(student[i].marks >= 50){
            console.log(student[i].name + " " + "Pass");
        }else{
             console.log(student[i].name + " " + "Fail");
        }
    }
}

checkResult(students); 

function areaOfCircle(radius){
    const pi = 3.14;
    return pi * radius * radius;
}

console.log(areaOfCircle(5)); 