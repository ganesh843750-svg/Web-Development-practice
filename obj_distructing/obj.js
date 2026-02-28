let message = document.getElementById("h")

const obj = {
    title : "Top gun",
    year : 1986,
    genre : "Action",
    star : "Tom Cruise",
    director : "Tony Scott"
}

// const title = obj.title
// const year = obj.year
// const genre = obj.genre
// const star = obj.star
// const director = obj.director

// this can be done in one line using destructuring
const{ title, year, genre, star, director } = obj


message.textContent = `The movie ${title} was released in ${year}. It is a ${genre} movie starring ${star} and directed by ${director}.`