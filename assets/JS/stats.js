const apiKeyStats =
  "51ae687c19be31627f1de69f03782058afd4074ad7d6fc8a835972cfbc42c7f9";

const leagueId = 152;
const statsContainer = document.getElementById("statsContainer");

const topScorersBtn = document.getElementById("topScorersBtn");
const yellowCardsBtn = document.getElementById("yellowCardsBtn");
const redCardsBtn = document.getElementById("redCardsBtn");


function renderPlayers(players, type) {
  statsContainer.innerHTML = "";

  if (!players || players.length === 0) {
    statsContainer.innerHTML = `<p class="no-data">No data available</p>`;
    return;
  }

  players.slice(0, 20).forEach((player) => {
    let goals = player.goals || 0;
    let yellow = player.yellow_cards || player.yellow || 0;
    let red = player.red_cards || player.red || 0;

    statsContainer.innerHTML += `
      <div class="player-card">
        <div class="player-left">
          <img 
            class="player-photo" 
            src="${player.player_image || 'https://via.placeholder.com/70?text=Player'}" 
            alt="${player.player_name}"
            onerror="this.src='https://via.placeholder.com/70?text=Player'"
          >

          <div class="player-info">
            <h3>${player.player_name || "Unknown Player"}</h3>

            <div class="team-row">
              <img 
                class="team-logo" 
                src="${player.team_logo || 'https://via.placeholder.com/28?text=T'}" 
                alt="${player.team_name || 'Team'}"
                onerror="this.src='https://via.placeholder.com/28?text=T'"
              >
              <p>${player.team_name || "Unknown Team"}</p>
            </div>
          </div>
        </div>

        <div class="player-stats">
          <div class="stat-box">
            <span>Goals</span>
            <strong>${goals}</strong>
          </div>

          <div class="stat-box">
            <span>Yellow</span>
            <strong>${yellow}</strong>
          </div>

          <div class="stat-box">
            <span>Red</span>
            <strong>${red}</strong>
          </div>
        </div>
      </div>
    `;
  });
}




function setActiveButton(activeBtn) {
  topScorersBtn.classList.remove("active");
  yellowCardsBtn.classList.remove("active");
  redCardsBtn.classList.remove("active");

  activeBtn.classList.add("active");
}



async function getTopScorers() {
  try {
    setActiveButton(topScorersBtn);
    statsContainer.innerHTML = `<p class="loading">Loading Top Scorers...</p>`;

    const response = await fetch(
      `https://apiv2.allsportsapi.com/football/?met=Topscorers&leagueId=${leagueId}&APIkey=${apiKeyStats}`
    );

    const data = await response.json();
    console.log("Top Scorers:", data);

    renderPlayers(data.result, "goals");
  } catch (error) {
    console.log("Top Scorers Error:", error);
    statsContainer.innerHTML = `<p class="error-message">Failed to load Top Scorers</p>`;
  }
}



async function getYellowCards() {
  try {
    setActiveButton(yellowCardsBtn);
    statsContainer.innerHTML = `<p class="loading">Loading Yellow Cards...</p>`;

    const response = await fetch(
      `https://apiv2.allsportsapi.com/football/?met=Topscorers&leagueId=${leagueId}&APIkey=${apiKeyStats}`
    );

    const data = await response.json();
    console.log("Yellow Cards:", data);

    renderPlayers(data.result, "yellow");
  } catch (error) {
    console.log("Yellow Cards Error:", error);
    statsContainer.innerHTML = `<p class="error-message">Failed to load Yellow Cards</p>`;
  }
}


// Red Cards


async function getRedCards() {
  try {
    setActiveButton(redCardsBtn);
    statsContainer.innerHTML = `<p class="loading">Loading Red Cards...</p>`;

    const response = await fetch(
      `https://apiv2.allsportsapi.com/football/?met=Topscorers&leagueId=${leagueId}&APIkey=${apiKeyStats}`
    );

    const data = await response.json();
    console.log("Red Cards:", data);

    renderPlayers(data.result, "red");
  } catch (error) {
    console.log("Red Cards Error:", error);
    statsContainer.innerHTML = `<p class="error-message">Failed to load Red Cards</p>`;
  }
}


// Buttons events

topScorersBtn.addEventListener("click", getTopScorers);
yellowCardsBtn.addEventListener("click", getYellowCards);
redCardsBtn.addEventListener("click", getRedCards);


// First load

getTopScorers();