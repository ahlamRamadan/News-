
// getNews
const NewsApiKey = "7dd11be61a01f9dfb5bdbda61ac6c50a";
const sportsUrl = `https://gnews.io/api/v4/search?q=sports&lang=en&max=3&apikey=${NewsApiKey}`;
const economyUrl = `https://gnews.io/api/v4/search?q=economy&lang=en&max=3&apikey=${NewsApiKey}`;

/////////////////////////////////////
//getSportsNews
async function getSportsNews() {
  try {
    const response = await fetch(sportsUrl);
    const data = await response.json();

    const articles = data.articles;

    const sportsImages = document.querySelectorAll(".sports-img");
    const sportsTitles = document.querySelectorAll(".sports-title");
    const sportsButtons = document.querySelectorAll(".sports-btn");

    for (let i = 0; i < articles.length; i++) {
      sportsImages[i].src = articles[i].image || "./assets/images/sports.jpg";
      sportsTitles[i].textContent = articles[i].title;

      sportsButtons[i].addEventListener("click", function () {
        window.open(articles[i].url, "_blank");
      });
    }
  } catch (error) {
    console.log("Error:", error);
  }
}
//////////////////////////////////////
// getEconomyNews

async function getEconomyNews() {
  try {
    const response = await fetch(economyUrl);
    const data = await response.json();

    const articles = data.articles;

    const economyImages = document.querySelectorAll(".economy-img");
    const economyTitles = document.querySelectorAll(".economy-title");
    const economyButtons = document.querySelectorAll(".economy-btn");

    for (let i = 0; i < articles.length; i++) {
      economyImages[i].src = articles[i].image || "./assets/images/economy.jpg";
      economyTitles[i].textContent = articles[i].title;

      economyButtons[i].addEventListener("click", function () {
        window.open(articles[i].url, "_blank");
      });
    }
  } catch (error) {
    console.log("Error:", error);
  }
}

getSportsNews();
getEconomyNews()
