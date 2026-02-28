let message = document.getElementById("h");
const mark = 50;

// if (mark <= 30){
//     message.textContent = "You need to work hard";
// }
// else{
//     message.textContent = "You are doing good";
// }

// ternary operator

//message.textContent = mark <= 30 ? "You need to work hard" : "You are doing great";


// if (mark <= 30){
//     message.textContent = "You need to work hard";
// }
// else if (mark <60){
//   message.textContent = "You are doing good";
//  }
//  else{
//     message.textContent = "Excellent work";
//  }
// ternary operator

message.textContent = mark <=30 ? "you need to work hard" 
: mark<60 ? "you are doing good" 
: "Excellent work";