const matchesDiv = document.getElementById("matches");
const searchInput = document.getElementById("search");

let matches = [];

async function loadMatches() {

    matchesDiv.innerHTML = "<h2>Đang tải dữ liệu...</h2>";

    try {

        const response = await fetch(
            "https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=2026-06-11&s=Soccer"
        );

        const data = await response.json();

        matches = data.events || [];

        renderMatches(matches);

    } catch (error) {

        matchesDiv.innerHTML =
            "<h2>Không lấy được dữ liệu.</h2>";

        console.log(error);
    }
}

function renderMatches(data) {

    matchesDiv.innerHTML = "";

    if (data.length === 0) {

        matchesDiv.innerHTML =
            "<h2>Không có trận đấu nào.</h2>";

        return;
    }

    data.forEach(match => {

        matchesDiv.innerHTML += `
            <div class="match">
                <div class="teams">
                    ${match.strHomeTeam}
                    vs
                    ${match.strAwayTeam}
                </div>

                <div class="score">
                    ${match.intHomeScore ?? "-"}
                    :
                    ${match.intAwayScore ?? "-"}
                </div>

                <div class="time">
                    ${match.dateEvent}
                </div>
            </div>
        `;
    });
}

searchInput.addEventListener("input", () => {

    const keyword =
        searchInput.value.toLowerCase();

    const filtered = matches.filter(m =>
        m.strHomeTeam.toLowerCase().includes(keyword) ||
        m.strAwayTeam.toLowerCase().includes(keyword)
    );

    renderMatches(filtered);
});

loadMatches();

setInterval(loadMatches, 30000);