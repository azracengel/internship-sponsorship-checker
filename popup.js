const button = document.getElementById("analyze");
const message = document.getElementById("message");
const results = document.getElementById("results");

async function getJobTab() {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab || !tab.url ||
      !tab.url.startsWith("https://www.linkedin.com/jobs/")) {
    return null;
  }

  return tab;
}

async function checkPage() {
  const tab = await getJobTab();

  if (!tab) {
    message.textContent =
      "This extension only works on LinkedIn Jobs pages.";
    button.disabled = true;
  }
}

button.addEventListener("click", async () => {
  results.replaceChildren();
  button.disabled = true;
  message.textContent = "Checking job description...";

  try {
    const tab = await getJobTab();

    if (!tab) {
      message.textContent = "Please open a LinkedIn job posting.";
      return;
    }

    const response = await chrome.tabs.sendMessage(tab.id, {
      action: "analyzeJob"
    });

    if (!response || response.error) {
      message.textContent =
        response?.error || "No job description found.";
      return;
    }

    message.textContent =
      "Analysis complete. Relevant text is highlighted on LinkedIn.";

    for (const [category, matches] of Object.entries(response.results)) {
      const card = document.createElement("div");
      card.className = "result-card";

      const heading = document.createElement("h3");
      heading.textContent = category;
      card.appendChild(heading);

      if (matches.length === 0) {
        const text = document.createElement("p");
        text.textContent = "Not specified";
        card.appendChild(text);
      } else {
        matches.forEach(match => {
          const text = document.createElement("p");
          text.textContent = match;
          card.appendChild(text);
        });
      }

      results.appendChild(card);
    }

    const questions = document.createElement("div");
    questions.className = "result-card";

    const heading = document.createElement("h3");
    heading.textContent = "Questions for the Recruiter";
    questions.appendChild(heading);

    const suggestions = {
      "Visa Sponsorship": "Does your company offer visa sponsorship?",
      "CPT": "Can international students with CPT authorization apply?",
      "OPT": "Do you accept students working through OPT?",
      "Work Authorization": "What work authorization is required for this position?"
    };

    let missing = false;

    for (const [category, question] of Object.entries(suggestions)) {
      if (response.results[category].length === 0) {
        const text = document.createElement("p");
        text.textContent = question;
        questions.appendChild(text);
        missing = true;
      }
    }

    if (!missing) {
      const text = document.createElement("p");
      text.textContent =
        "Confirm how the stated requirements apply to your individual situation.";
      questions.appendChild(text);
    }

    results.appendChild(questions);

  } catch (error) {
    message.textContent =
      "Unable to analyze this page. Refresh LinkedIn and try again.";
  } finally {
    button.disabled = false;
  }
});

checkPage();