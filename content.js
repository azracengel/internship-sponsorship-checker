console.log("Internship Sponsorship Checker is running!");

const categories = {
  "Visa Sponsorship": /\bsponsor(?:ship|ed|ing|s)?\b/i,
  "CPT": /\bCPT\b|curricular practical training/i,
  "OPT": /\bOPT\b|optional practical training/i,
  "Work Authorization": /work authorization|authorized to work|right to work|work permit/i
};

function analyzeJob() {
  if (!location.pathname.startsWith("/jobs/")) {
    return { error: "Open a LinkedIn job posting first." };
  }

  const description = document.querySelector(
    "#job-details, .jobs-description__content, .jobs-description-content__text, .show-more-less-html__markup"
  );

  if (!description || !description.innerText.trim()) {
    return {
      error: "No job description found. Open a job posting and expand its description."
    };
  }

  const sentences = description.innerText
    .split(/(?<=[.!?])\s+|\n+/)
    .map(text => text.trim())
    .filter(Boolean);

  const results = {};

  for (const [category, pattern] of Object.entries(categories)) {
    results[category] = sentences.filter(text => pattern.test(text));
  }

  highlightMatches(description);

  return { results };
}

function highlightMatches(description) {
  const walker = document.createTreeWalker(
    description,
    NodeFilter.SHOW_TEXT
  );

  const nodes = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;

    if (!node.parentElement.closest("mark, script, style, button")) {
      nodes.push(node);
    }
  }

  nodes.forEach(node => {
    const parts = node.textContent.split(/(?<=[.!?])\s+|\n+/);
    const fragment = document.createDocumentFragment();

    parts.forEach((part, index) => {
      const matched = Object.values(categories).some(
        pattern => pattern.test(part)
      );

      if (matched) {
        const mark = document.createElement("mark");
        mark.textContent = part;
        mark.style.backgroundColor = "#fff0a6";
        mark.style.color = "#222222";
        fragment.appendChild(mark);
      } else {
        fragment.appendChild(document.createTextNode(part));
      }

      if (index < parts.length - 1) {
        fragment.appendChild(document.createTextNode(" "));
      }
    });

    if (parts.some(part =>
      Object.values(categories).some(pattern => pattern.test(part))
    )) {
      node.replaceWith(fragment);
    }
  });
}

chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {
    if (message.action === "analyzeJob") {
      sendResponse(analyzeJob());
    }
  }
);
