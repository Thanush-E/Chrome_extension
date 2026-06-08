const historyDiv =
document.getElementById("history");

const clearBtn =
document.getElementById("clearBtn");

const searchInput =
document.getElementById("search");

let allHistory = [];

function renderHistory(data){

    historyDiv.innerHTML = "";

    data
    .slice()
    .reverse()
    .forEach(item => {

        const div =
        document.createElement("div");

        div.className = "item";

        div.innerHTML = `
            <div class="title">
                ${item.title}
            </div>

            <div class="host">
                ${item.hostname}
            </div>

            <div class="count">
                Visits : ${item.visitCount}
            </div>

            <div class="time">
                ${item.visitedAt}
            </div>
        `;

        historyDiv.appendChild(div);
    });
}

function loadHistory(){

    chrome.storage.local.get(
      ["history"],
      (result) => {

        allHistory =
        result.history || [];

        document.getElementById(
          "totalPages"
        ).textContent =
        allHistory.length;

        const uniqueSites =
        new Set(
            allHistory.map(
              item => item.hostname
            )
        );

        document.getElementById(
          "uniqueSites"
        ).textContent =
        uniqueSites.size;

        renderHistory(allHistory);
      }
    );
}

searchInput.addEventListener(
  "input",
  () => {

    const keyword =
    searchInput.value
    .toLowerCase();

    const filtered =
    allHistory.filter(item =>
      item.title
      .toLowerCase()
      .includes(keyword)
      ||
      item.hostname
      .toLowerCase()
      .includes(keyword)
    );

    renderHistory(filtered);
  }
);

clearBtn.addEventListener(
  "click",
  () => {

    chrome.storage.local.set({
      history:[]
    });

    loadHistory();
  }
);

loadHistory();