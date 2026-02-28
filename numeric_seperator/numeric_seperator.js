/* use numneric seperator to seperate out the digits into groups of three for better readability */

let bacnk_balance = document.getElementById("bank")
const tomsBankBalanceGBP = 51_656_645_645_645_645_261n
bacnk_balance.textContent = `Tom's bank balance is ${tomsBankBalanceGBP}`


// bigint can be used to represent very large integers, and the numeric seperator can be used to make them more readable. In this example, 
// we have a bank balance that is a very large number, and we use the numeric seperator to make it easier to read.
// represented with n at the end to indicate that it is a bigint. 
// The numeric seperator does not affect the value of the number, it is just for readability.