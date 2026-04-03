const apiKeyStandings =
  "51ae687c19be31627f1de69f03782058afd4074ad7d6fc8a835972cfbc42c7f9";

const leagueId = 152;
const standingsBody = document.getElementById("standingsBody");

async function getLeagueStandings() {
  try {
    const response = await fetch(
      `https://apiv2.allsportsapi.com/football/?met=Standings&leagueId=${leagueId}&APIkey=${apiKeyStandings}`
    );

    const data = await response.json();
    console.log(data);

    const standings = data.result.total || [];

    standingsBody.innerHTML = "";

    standings.forEach((team) => {
      standingsBody.innerHTML += `
        <tr>
          <td>${team.standing_place}</td>
          <td><img src="${team.team_logo}" alt="${team.standing_team}"></td>
          <td class="team-name">${team.standing_team}</td>
          <td>${team.standing_P}</td>
          <td>${team.standing_W}</td>
          <td>${team.standing_D}</td>
          <td>${team.standing_L}</td>
          <td>${team.standing_F}</td>
          <td>${team.standing_A}</td>
          <td>${team.standing_GD}</td>
          <td>${team.standing_PTS}</td>
        </tr>
      `;
    });
  } catch (error) {
    console.log("Standings Error:", error);
  }
}

getLeagueStandings();