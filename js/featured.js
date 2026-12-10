// Featured destination
// Clicking "Next destination" shows the next place in the list and
// highlights its card in the gallery. After the last place it goes
// back to the first one.

// The destination names, in the same order as the cards in the gallery
var destinations = [
    "Tokyo: Shibuya Crossing",
    "Tokyo: Senso-ji Temple",
    "Kyoto: Fushimi Inari Taisha",
    "Kyoto: Kinkaku-ji",
    "Kyoto: Arashiyama Bamboo Grove",
    "Osaka: Dotonbori",
    "Nara: Nara Park",
    "Miyajima: Itsukushima Shrine",
    "Himeji Castle",
    "Mount Fuji"
];

// The position (index) of the destination being shown. Arrays start at 0.
var index = 0;

// Grab the elements we need from the page
var featuredName = document.getElementById("featuredName");
var nextButton = document.getElementById("nextButton");
var cards = document.querySelectorAll(".gallery .item");

// Show the destination at the current index and highlight its card
function showFeatured() {
    featuredName.textContent = destinations[index];

    // remove the highlight from every card, then add it to the current one
    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove("featured");
    }
    cards[index].classList.add("featured");
}

// Each click moves to the next destination
nextButton.addEventListener("click", function () {
    index = index + 1;

    // After the last destination, go back to the first one
    if (index == destinations.length) {
        index = 0;
    }

    showFeatured();
});

// Highlight the first destination when the page loads
showFeatured();
