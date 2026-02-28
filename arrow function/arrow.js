// //let h = document.getElementById("h")
// let balance = document.getElementById("b")

// const arrow = () =>{
//  // h.textContent = "Arrow function"
//   //console.log("Arrow function")
// }
// // if we have parameters then we need to use parentheses but if we dont have parameters then we can omit the parentheses
// const arrow2 = amount => {
// balance.textContent = `Your balance is ${amount}`
//console.log(`Your balance is ${amount}`)
// }
// arrow()
// arrow2(1000)

// const arrow3 = (name,amount) => console.log(`${name}'s balance is ${amount}`)

// arrow3("Tom",2000)




// functions
//When  to use brackets and when not to use brackets
// if we have only one parameter then we can omit the parentheses but if we have more than one parameter then we need to use parentheses
// if we have only one statement in the function body then we can omit the curly braces and the return keyword but if we have more than one statement then we need to use curly braces and the return keyword


// let arr = [1,6,8,9,10]
// console.log(arr.length)
// function calculatetotal(arr = [0],discount=0){
// let sum = arr.reduce((acc,total) =>
//     acc + total,0
// )
// return sum - discount
// }
// balance.textContent = calculatetotal()


// variable parameters or rest
// but keep in mind that rest parameters must be the last parameter in the function definition
// function setpermissionlevel(permissionlevel, ...names){
//     names.forEach((name)=>{
//         balance.textContent += `${name} is ${permissionlevel},,,,,\n` 
//     })
// }

// setpermissionlevel("admin","Tom","Jerry","Spike","Gani")


// callback functions
function getdata(callback){
    callback()
}

const emailnotification = () => console.log("Email notification sent")
const smsnotification = () => console.log("SMS notification sent")

getdata(emailnotification)
getdata(smsnotification)