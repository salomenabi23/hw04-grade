
// პროგრამა ამოწმებს ქულას და განსაზღვრავს შეფასებას

let score = 40;
let grade;

if (score >= 91){
    grade = 'A';
}else if(score >= 81){
    grade ='B';
}else if(score >= 71){
    grade = 'C';
}else if(score >= 61){
    grade = 'D';
}else if(score >= 51){
    grade = 'E';
}else{
    grade = 'F';
}

let result = score >= 51 ? "გილოცავთ! თქვენ ჩააბარეთ გამოცდა!" : "სამწუხაროდ,ვერ  ჩააბარეთ გამოცდა!";

console.log("ქულა:", score);
console.log("შეფასება:",grade);
console.log(result);

switch (grade){
    case "A" :{
        console.log("შესანიშნავი შედეგია!");
    }break;
    case "B" :{
        console.log("კარგი შედეგია!");
    }break;
    case "C" :{
        console.log("საშუალო შედეგია!");
    }break;
    case "D" :{
        console.log("საშუალოზე დაბალი შედეგია!");
    }break;
    case "E" :{
        console.log("დაბალი შედეგია!");
    }break;
    case "F" :{
        console.log("ძალიან დაბალი შედეგია!");
    }break;
}