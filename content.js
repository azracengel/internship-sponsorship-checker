console.log("Internship Sponsorship Checker is running!");

const categories = {
  "Visa Sponsorship": /\bsponsor(?:ship|ed|ing|s)?\b/i,
  "CPT": /\bCPT\b|curricular practical training/i,
  "OPT": /\bOPT\b|optional practical training/i,
  "Work Authorization": /work authorization|authorized to work|right to work|work permit|eligible to work/i
};

function findJobDescription() {
  const selectors = [
    "#job-details",
    ".jobs-description__content",
    ".jobs-description-content__text",
    ".show-more-less-html__markup",
    ".jobs-box__html-content",
    ".jobs-description",
    '[data-testid="job-description"]'
  ];

  for (const selector of selectors) {
    const elements = document.querySelectorAll(selector);

    for (const element of elements) {
      if (element.innerText?.trim().length > 50) {
        return element;
      }
    }
  }

  const headings = document.querySelectorAll(
    "h1, h2, h3, h4, p, span, [role='heading']"
  );

  for (const heading of headings) {
    if (heading.innerText?.trim().toLowerCase() === "about the job") {
      let container = heading.parentElement;

      for (let i = 0; i < 4 && container; i++) {
        if (container.innerText?.trim().length > 150) {
          return container;
        }

        container = container.parentElement;
      }
    }
  }

  return null;
}

function analyzeJob() {
  const description = findJobDescription();

  if (!description) {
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
    results[category] = sentences.filter(
      text => pattern.test(text)
    );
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
    const text = node.textContent;

    const matched = Object.values(categories).some(
      pattern => pattern.test(text)
    );

    if (matched) {
      const mark = document.createElement("mark");

      mark.textContent = text;
      mark.style.backgroundColor = "#fff0a6";
      mark.style.color = "#222222";

      node.replaceWith(mark);
    }
  });
}

chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {
    if (message.action === "analyzeJob") {
      try {
        sendResponse(analyzeJob());
      } catch (error) {
        sendResponse({
          error: "Unable to read the job description. Please try again."
        });
      }
    }
  }
);
