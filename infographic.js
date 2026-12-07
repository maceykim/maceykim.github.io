
const sportsData = {
    lacrosse: {
        name: "LACROSSE",
        growth: "+175.4%",
        description: "Lacrosse experienced the largest percentage increase among the five sports featured."
    },
    soccer: {
        name: "SOCCER",
        growth: "+73.3%",
        description: "Women's soccer participation grew by 73.3% between 2001 and 2025."
    },
    volleyball: {
        name: "VOLLEYBALL",
        growth: "+59%",
        description: "Women's volleyball participation increased by 59% between 2001 and 2025."
    },
    softball: {
        name: "SOFTBALL",
        growth: "+51.8%",
        description: "Women's softball participation grew by 51.8% between 2001 and 2025."
    },
    basketball: {
        name: "BASKETBALL",
        growth: "+21.6%",
        description: "Women's basketball participation increased by 21.6% between 2001 and 2025."
    }
};

function showSport(sport) {
    const selectedSport = sportsData[sport];

    if (!selectedSport) return;

    document.getElementById("sport-name").textContent = selectedSport.name;
    document.getElementById("growth").textContent = selectedSport.growth;
    document.getElementById("sport-description").textContent = selectedSport.description;

    // Highlight the selected sport
    const buttons = document.querySelectorAll(".sports-grid button");

    buttons.forEach(button => {
        button.classList.remove("active");

        if (button.getAttribute("onclick").includes(sport)) {
            button.classList.add("active");
        }
    });
}

// Display lacrosse when the page first loads
showSport("lacrosse");
