const trails = [
  {
    name: "Pine Ridge Loop",
    region: "Northwood",
    difficulty: "Easy",
    distance: "2.4 mi",
    description: "A quiet loop beneath tall pines, with a sunny overlook halfway around."
  },
  {
    name: "Fern Creek Path",
    region: "Green Valley",
    difficulty: "Moderate",
    distance: "4.1 mi",
    description: "Follow a clear-running creek through fern-lined woodland and mossy rocks."
  },
  {
    name: "Eagle Point Trail",
    region: "Highlands",
    difficulty: "Challenging",
    distance: "6.8 mi",
    description: "A steady climb rewarded with wide-open views from a rocky summit."
  },
  {
    name: "Willow Meadow Walk",
    region: "Riverbend",
    difficulty: "Easy",
    distance: "1.7 mi",
    description: "An easy riverside stroll through open meadow and graceful willow trees."
  }
];

const searchInput = document.querySelector("#trail-search");
const trailList = document.querySelector("#trail-list");
const trailCount = document.querySelector("#trail-count");
const emptyState = document.querySelector("#empty-state");

function renderTrails(query = "") {
  const searchTerm = query.trim().toLocaleLowerCase();
  const matchingTrails = trails.filter((trail) =>
    [trail.name, trail.region, trail.difficulty].some((value) =>
      value.toLocaleLowerCase().includes(searchTerm)
    )
  );

  trailList.replaceChildren(...matchingTrails.map((trail) => {
    const card = document.createElement("article");
    card.className = "trail-card";

    const title = document.createElement("h2");
    title.textContent = trail.name;

    const description = document.createElement("p");
    description.textContent = trail.description;

    const metadata = document.createElement("div");
    metadata.className = "trail-meta";

    for (const detail of [trail.region, trail.distance, trail.difficulty]) {
      const badge = document.createElement("span");
      badge.textContent = detail;
      metadata.append(badge);
    }

    card.append(title, description, metadata);
    return card;
  }));

  trailCount.textContent = `${matchingTrails.length} ${matchingTrails.length === 1 ? "trail" : "trails"}`;
  emptyState.hidden = matchingTrails.length > 0;
}

searchInput.addEventListener("input", (event) => {
  renderTrails(event.currentTarget.value);
});

renderTrails();
