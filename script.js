const search = document.querySelector(".search")
const filter = document.getElementById("store-search")
const close = document.getElementById("store-search-close")
search.addEventListener("click", () => filter.classList.toggle("hidden"))
close.addEventListener("click" , () => filter.classList.add("hidden"))

let searchInput = document.querySelector('#text-input')

let priceInput = document.querySelector('#price-limit')


let hearts = document.querySelectorAll(".fa-heart") // list or array

let cards = document.querySelectorAll(".card")

hearts.forEach(heart => { // heart: for each element inside of the hearts array
  favorites(heart)
});
// function called favorites we can call it by writing favorites()
function favorites(element){
  element.addEventListener("click", () => element.classList.toggle("red"))
}
function filterProducts(){
  let searchValue = searchInput.value
  let maxPrice = priceInput.value
  cards.forEach(element => {
    const cardInnerText = element.innerText
    const cardInnerTextParts = cardInnerText.split("$")
    // ['Camera\n\n', '9.99']
    const price = Number(cardInnerTextParts[1])

    if((maxPrice >= price || maxPrice == 0) && element.innerText.toLowerCase().includes(searchValue.toLowerCase())){
      element.classList.remove("hidden")
    }else{ // maxPrice < price
      element.classList.add("hidden")
    }
    console.log(price)
  });

}


searchInput.addEventListener("input", filterProducts)
priceInput.addEventListener("input", filterProducts)
