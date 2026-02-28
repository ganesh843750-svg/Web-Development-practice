let message = document.getElementById("h");

function slectedItem(item){
    let price = 0
    switch(item){
        case "coffee":
            price = 2
            break;
        case "Sandwiches":
            price = 5
            break;
        case "Salad":
            price = 4
            break;
        case "lemon cake":
            price = 3
            break;
        default:
            message.textContent = `Sorry, we don't have ${item} in our menu.`;
        
    }
    message.textContent = `You have selected ${item} and the price is $${price}`;
}

slectedItem("Sandwiches")
