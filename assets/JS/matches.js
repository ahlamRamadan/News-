
const apiKeyMatches =
  "51ae687c19be31627f1de69f03782058afd4074ad7d6fc8a835972cfbc42c7f9";

const leagueId = 152;

const matchesContainer = document.getElementById("matchesContainer");
const teamSearchInput = document.getElementById("teamSearch");
const matchDateInput = document.getElementById("matchDate");
const filterBtn = document.getElementById("filterBtn");

let allMatches = [];

function getMatchDisplay(match) {
  if (match.event_live === "1") {
    return {
      status: "Live Now",
      score: match.event_final_result || "Live",
    };
  }

  if (
    match.event_status === "Finished" ||
    match.event_status === "FT" ||
    (match.event_final_result && match.event_final_result !== "-")
  ) {
    return {
      status: "Finished",
      score: match.event_final_result || "Ended",
    };
  }

  return {
    status: "Not Started",
    score: "VS",
  };
}

function displayMatches(matchesArray) {
  matchesContainer.innerHTML = "";

  if (matchesArray.length === 0) {
    matchesContainer.innerHTML = `<p class="no-matches">No matches found</p>`;
    return;
  }

  matchesArray.forEach((match) => {
    const matchDisplay = getMatchDisplay(match);

    matchesContainer.innerHTML += `
      <div class="match-card">
        <div class="team-box">
          <img src="${match.home_team_logo}" alt="${match.event_home_team}">
          <p>${match.event_home_team}</p>
        </div>

        <div class="match-info">
          <p class="match-status">${matchDisplay.status}</p>
          <p class="match-score">${matchDisplay.score}</p>
          <p class="match-date">${match.event_date} - ${match.event_time}</p>
        </div>

        <div class="team-box">
          <img src="${match.away_team_logo}" alt="${match.event_away_team}">
          <p>${match.event_away_team}</p>
        </div>
      </div>
    `;
  });
}

async function getLeagueMatches() {
  try {
    const response = await fetch(
      `https://apiv2.allsportsapi.com/football/?met=Fixtures&leagueId=${leagueId}&from=2025-08-01&to=2026-05-31&APIkey=${apiKeyMatches}`
    );

    const data = await response.json();
    console.log(data);

    allMatches = data.result || [];

    const liveMatches = allMatches.filter((match) => match.event_live === "1");

    const finishedMatches = allMatches.filter(
      (match) =>
        match.event_status === "Finished" ||
        match.event_status === "FT" ||
        (match.event_final_result && match.event_final_result !== "-")
    );

    const upcomingMatches = allMatches.filter(
      (match) => match.event_status === "Not Started"
    );

    const selectedMatches = [
      ...liveMatches.slice(0, 3),
      ...finishedMatches.slice(0, 3),
      ...upcomingMatches.slice(0, 4),
    ];

    displayMatches(selectedMatches);
  } catch (error) {
    console.log("League Matches Error:", error);
  }
}

function filterMatches() {
  const teamValue = teamSearchInput.value.toLowerCase().trim();
  const dateValue = matchDateInput.value;

  const filteredMatches = allMatches.filter((match) => {
    const matchesTeam =
      match.event_home_team.toLowerCase().includes(teamValue) ||
      match.event_away_team.toLowerCase().includes(teamValue);

    const matchesDate = dateValue === "" || match.event_date === dateValue;

    return matchesTeam && matchesDate;
  });

  displayMatches(filteredMatches);
}

filterBtn.addEventListener("click", filterMatches);

getLeagueMatches();
