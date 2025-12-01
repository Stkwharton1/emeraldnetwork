// Copy server IP
function copyIP() {
    const ip = "lightvanilla.qzz.io";
    navigator.clipboard.writeText(ip);
    alert("Server IP copied: " + ip);
}

// --- SERVER STATUS ---
async function updateServerStatus() {
    const statusEl = document.getElementById("server-status");
    const playersEl = document.getElementById("online-players");
    const serverIP = "lightvanilla.qzz.io"; // Replace with your server IP

    try {
        // Using a public Minecraft server status API
        const response = await fetch(`https://api.mcsrvstat.us/2/${serverIP}`);
        const data = await response.json();

        if (data.online) {
            statusEl.textContent = "Server is ONLINE ✅";
            playersEl.textContent = `Players Online: ${data.players.online} / ${data.players.max}`;
        } else {
            statusEl.textContent = "Server is OFFLINE ❌";
            playersEl.textContent = "";
        }
    } catch (err) {
        console.error("Error fetching server status:", err);
        statusEl.textContent = "Unable to fetch server status.";
        playersEl.textContent = "";
    }
}

// Update server status every 30 seconds
updateServerStatus();
setInterval(updateServerStatus, 30000);

// --- PLAYER LOOKUP ---
async function searchPlayer(username) {
    const infoEl = document.getElementById("player-info");
    infoEl.innerHTML = "Searching...";

    try {
        // Replace this URL with your JSONBin or Firebase API endpoint
        const response = await fetch("https://api.jsonbin.io/v3/b/YOUR_BIN_ID/latest", {
            headers: {
                "X-Master-Key": "YOUR_JSONBIN_KEY"
            }
        });
        const data = await response.json();
        const players = data.record.players; // Assuming { "players": [ { username, kills, deaths, rank, timePlayed } ] }

        const player = players.find(p => p.username.toLowerCase() === username.toLowerCase());
        if (player) {
            infoEl.innerHTML = `
                <p><strong>Username:</strong> ${player.username}</p>
                <p><strong>Rank:</strong> ${player.rank}</p>
                <p><strong>Kills:</strong> ${player.kills}</p>
                <p><strong>Deaths:</strong> ${player.deaths}</p>
                <p><strong>Time Played:</strong> ${player.timePlayed}</p>
                <img src="https://crafatar.com/avatars/${player.username}?size=128" alt="${player.username} avatar">
            `;
        } else {
            infoEl.textContent = "Player not found.";
        }
    } catch (err) {
        console.error(err);
        infoEl.textContent = "Error fetching player data.";
    }
}

// Example: player search form submission
document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("player-search-form");
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const username = document.getElementById("player-username").value.trim();
            if (username) searchPlayer(username);
        });
    }
});
fetch("players.json")
  .then(response => response.json())
  .then(data => {
    const players = data.players;
    // update leaderboard + lookup logic here
  });

