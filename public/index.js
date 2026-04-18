const cards = ["Haircuts_Styling", "Nail_care", "Massage_therapy", "Makeup_application", "hair_rem"];

for (let i=0; i < cards.length; i++){
    document.querySelector("#"+ cards[i]).addEventListener("click", function(){
        console.log(cards[i]);
    })
}
