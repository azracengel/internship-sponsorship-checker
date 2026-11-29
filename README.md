# Internship & Visa Sponsorship Checker

## Overview

This Chrome extension helps international students identify visa sponsorship, CPT, OPT, and work authorization information while searching for internships on LinkedIn.

I created this extension because, as an international student at Babson College, I often spend a lot of time reading job descriptions to understand whether I might be eligible to apply.

## Features

- Reads LinkedIn job descriptions.
- Identifies visa sponsorship information.
- Detects CPT and OPT references.
- Identifies work authorization requirements.
- Highlights relevant text on LinkedIn.
- Displays "Not specified" when no matching information is found.
- Suggests questions to ask recruiters.
- Displays an error message when a job description cannot be found.

## Installation

1. Download or clone this repository.
2. Open Google Chrome.
3. Go to chrome://extensions.
4. Enable Developer mode.
5. Click Load unpacked.
6. Select the project folder.
7. Pin the extension to the Chrome toolbar.

## How to Use

1. Open LinkedIn Jobs.
2. Select an internship posting.
3. Expand the full job description.
4. Click the Internship Checker extension icon.
5. Click Analyze Job Posting.
6. Review the results and suggested recruiter questions.

## Technologies Used

- HTML
- CSS
- JavaScript
- Chrome Manifest V3
- Chrome Extension APIs

## Testing

I successfully installed the extension and confirmed that the content script runs on LinkedIn.

I tested the extension on a P&G Brand Management internship. The extension displayed "Not specified" for sponsorship, CPT, OPT, and work authorization and generated questions to ask the recruiter.

During development, I encountered an issue where the extension could not locate LinkedIn's job description. I updated the content script to recognize additional page structures, which allowed the extension to return results.

## Limitations

The extension uses keyword matching rather than an AI model. It may miss information expressed using unfamiliar wording.

LinkedIn may change its website structure, which could affect the extension.

The extension does not make final decisions about work authorization or visa eligibility. Users should confirm their eligibility with employers and international student advisors.

## Privacy

The extension processes job descriptions locally in the browser. It does not require an API key or send job descriptions to an external AI service.

## Project Proposal

[View Project Proposal](PROPOSAL.md)

## Agent Instructions

[View Agent Instructions](AGENTS.md)


## User Testing and Feedback

I asked Olympia, who is also an international student at Babson, to test my Chrome extension. Since she also has to consider visa sponsorship and work authorization when applying for internships, she was a relevant user for my project.

### Feedback

- The installation instructions were easy to follow.
- The purpose of the extension was clear and relevant to international students.
- The Analyze Job Posting button worked.
- She suggested adding an explanation of what "Not specified" means because international students might incorrectly assume that they are not eligible to apply.

### Improvement Based on Feedback

Based on Olympia's feedback, I updated popup.html to include a short explanation that "Not specified" means the job description does not provide the information and does not necessarily mean that the student is ineligible to apply.

This improvement makes the results clearer and helps users avoid making incorrect assumptions about internship eligibility.

## Application State Testing

| State | Result |
| --- | --- |
| Empty state | Passed |
| In use state | Passed |
| Unsupported page state | Passed |
| Invalid input state | Passed |

I also downloaded my project directly from GitHub as a ZIP file and installed it as an unpacked Chrome extension to confirm that the installation worked independently of my original development folder.
