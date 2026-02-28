 let input_btn = document.getElementById("input-btn")
 const inputEl = document.getElementById("input-el")
 const ulEl = document.getElementById("leads-list")
 let myLeads = []
 let lw = document.getElementById("mylead")
 let del_btn = document.getElementById("del-btn")
 let tab_btn = document.getElementById("tab-btn")
 let itemlist = JSON.parse(localStorage.getItem("myleads_links"))
 if(itemlist){
    myLeads = itemlist
    show()
 }
 
function show(){  
ulEl.innerHTML = ""
let listitems = ""
for(let i=0;i< myLeads.length;i++){
    listitems += `<li><a target='_blank' href='${myLeads[i]}'>${myLeads[i]}</a></li>` + "\n"
}
ulEl.innerHTML += listitems
}
tab_btn.addEventListener("click", function(){
    chrome.tabs.query({active:true, currentWindow:true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myleads_links", JSON.stringify(myLeads))
        show()
    })
})



del_btn.addEventListener("dblclick", function(){
    localStorage.clear()
    myLeads = []
    show()
})

input_btn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
     localStorage.setItem("myleads_links", JSON.stringify(myLeads))
      show()
    inputEl.value = ""
})














 //m1
// let listitems =  `<li>
//  <a target='_blank' href='${inputEl.value}'>${inputEl.value}</a> 
//  </li>`
// m2
// "<li>
// <a target='_blank' href='" + inputEl.value + "'>
// " + inputEl.value + "
// </a>
// </li>"

// Method 2 of innerHTML
    //    document.createElement("li")
    //    li.textContent = myLeads[i]
    //    ulEl.append(li)


//const, addEventlistener, value,innerHTML,
//  push,template string, createelement, converting string to number i.e Number(),typeof, localstorage, json



// Truthy and Falsy values in JavaScript
// Falsy values: 0, "", null, undefined, NaN, false
// Truthy values: All values that are not falsy (e.g., "0", " ", [], {}, true)