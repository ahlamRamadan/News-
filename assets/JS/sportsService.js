const apiKeySF =
  "51ae687c19be31627f1de69f03782058afd4074ad7d6fc8a835972cfbc42c7f9";

async function getLiveMatches() {
  try {
    const response = await fetch(
      `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${apiKeySF}`
    );

    const data = await response.json();
    console.log(data);

    const matches = data.result;
    const matchesContainer = document.getElementById("matches-container");

    matchesContainer.innerHTML = "";

    let liveMatchesCount = 0;

    matches.forEach((match) => {
      if (match.event_live !== "1") return;
      if (liveMatchesCount >= 3) return;

      matchesContainer.innerHTML += `
        <div class="match-box">
          <div class="team">
            <img src="${match.home_team_logo}" alt="${match.event_home_team}">
            <p>${match.event_home_team}</p>
          </div>

          <div class="score">${match.event_final_result}</div>

          <div class="team">
            <img src="${match.away_team_logo}" alt="${match.event_away_team}">
            <p>${match.event_away_team}</p>
          </div>
        </div>
      `;

      liveMatchesCount++;
    });

    if (liveMatchesCount === 0) {
      matchesContainer.innerHTML = `<p class="no-matches">No live matches now</p>`;
    }

  } catch (error) {
    console.log("Matches Error:", error);
  }
}

getLiveMatches();