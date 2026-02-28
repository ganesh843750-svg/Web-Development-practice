function getImagePromise(images){
    return new Promise((resolve,reject) =>{
        setTimeout(() =>{
    const img = new Image()
    img.src = images
    img.alt = "Raandom Images"
    img.addEventListener('load',() => resolve(img))
    img.addEventListener('error', () => reject("image as not loaded"))
        },500)
    })


    
}

img_arr = [
    'https://th.bing.com/th/id/OIP.G37tgeQqSNt7v2oPfj9ltQHaE7?w=234&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    'https://th.bing.com/th/id/OIP.7cRYFyLoDEDh4sRtM73vvwHaDg?w=375&h=166&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    'https://th.bing.com/th/id/OIP.JPogPMSOOv8g9WJdtLUluAHaEe?w=220&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
]

async function loadImages(img_arr){
    const imgs = document.getElementById('img_container')
   
    const promises = img_arr.map((url) => getImagePromise(url))
    
    try{
        const images = await Promise.all(promises)
        images.forEach((img) => imgs.appendChild(img))

    }catch(err){
        console.log(err)
    }
    
}

 const btn = document.getElementById('btn')
 btn.addEventListener('click', () => loadImages(img_arr))