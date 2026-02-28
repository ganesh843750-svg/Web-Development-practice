// Date object constructor
let date = document.getElementById("date")

const dateSnapshot = new Date()
date.textContent =
 ` Year:${dateSnapshot.getFullYear().toString()}
 \n Month: ${dateSnapshot.getMonth().toString()}
\n Date:${dateSnapshot.getDate().toString()}
\n Hours: ${dateSnapshot.getHours().toString()}
\n Minuts: ${dateSnapshot.getMinutes().toString()}
\n Seconds: ${dateSnapshot.getSeconds().toString()}
 \n Milliseconds:${dateSnapshot.getMilliseconds().toString()}+
 \n Timezone: ${dateSnapshot.getTimezoneOffset().toString()}
\n time combained : ${dateSnapshot.toLocaleTimeString()}`


 // Error object constructor
 let error = document.getElementById("error")
 function checkUsername(username){
    if(username){
        error.textContent = "Username is valid"
    }
    else{
        error.textContent = new Error("Username is required")
        // we can also throw an error instead of displaying it
        //  in the DOM but it will stop the execution of the script and display the error in the console
         //error.textContent = throw new Error("Username is required")
    }
}
checkUsername()
