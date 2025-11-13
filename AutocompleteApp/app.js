const search = document.getElementById("search");
const matchList = document.getElementById("match-list");

// search the states.json and fillter it

const searchStates = async (searchText) => {
  const res = await fetch("../Data/states.json");
  const states = await res.json();
  // console.log(states)

  // get matches to current text input

  let matches = states.filter((state) => {
    // A Regular Expression (RegExp) is a sequence of characters that forms a search pattern.
    const regex = new RegExp(`^${searchText}`, "gi");
    return state.name.match(regex) || state.abbr.match(regex);
  });
  if (searchText.length === 0) {
    matches = [];
    matchList.innerHTML = "";
  }

  outputHtml(matches);
};
search.addEventListener("input", () => {
  searchStates(search.value);
});

// Show result in html

const outputHtml = (matches) => {
  if (matches.length > 0) {
    const html = matches
      .map(
        (match) =>
          `<div class="card card-body mb-1" >
                <h4>${match.name} (${match.abbr}) <span class="text-primary">${match.capital}</span></h4>
                <small>Lat: ${match.lat} / Long: ${match.long}</small>
            </div>`
      )
      .join("");

    // console.log(html)
    matchList.innerHTML = html;
  }
};

// Exchange rate API

async function exchangeRate() {
  let ratefetch = await fetch(
    "https://api.exchangeratesapi.io/v1/latest?access_key=4d0eb229e9b73a68376045c8ebd8dd74&symbols=GBP,JPY,EUR"
  );
  let rateData = await ratefetch.json();
  console.log(rateData);
}

exchangeRate();
