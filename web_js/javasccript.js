let elements = document.getElementById("count")

let count = 0

function increment(){
    count = count + 1
    elements.innerText = count
    console.log(count)
}