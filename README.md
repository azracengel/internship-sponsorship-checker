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


## User test

I asked Olympia, who is also an international student at Babson, to test my Chrome extension. Since she also has to consider visa sponsorship and work authorization when applying for internships, she was a relevant user for my project.

### Feedback

- The installation instructions were easy to follow.
- The purpose of the extension was clear and relevant to international students.
- The Analyze Job Posting button worked.
- She suggested adding an explanation of what "Not specified" means because international students might incorrectly assume that they are not eligible to apply.

### Improvement Based on Feedback

Based on Olympia's feedback, I updated popup.html to include a short explanation that "Not specified" means the job description does not provide the information and does not necessarily mean that the student is ineligible to apply.

This improvement makes the results clearer and helps users avoid making incorrect assumptions about internship eligibility.

[View the improvement commit](https://github.com/azracengel/internship-sponsorship-checker/commit/db41f19)


## Tests

| State | Result |
| --- | --- |
| Empty state | Passed |
| In use state | Passed |
| Unsupported page state | Passed |
| Invalid input state | Passed |

I also downloaded my project directly from GitHub as a ZIP file and installed it as an unpacked Chrome extension to confirm that the installation worked independently of my original development folder.


## AI Reflection

I used AI throughout this project to help me plan my Chrome extension, write code, debug errors, and improve the user experience.

One of the biggest challenges I faced was getting the extension to correctly detect LinkedIn job descriptions. Initially, the Analyze Job Posting button did not work properly, and the extension could not find the job description. I worked with AI to troubleshoot these issues and tested the extension again after making changes.

Through this project, I learned how HTML, CSS, JavaScript, and Chrome extensions work together. I also learned how important it is to test different application states instead of only testing when everything works correctly.

I made the decisions about the purpose, features, and design of my extension. As an international student, I wanted to create something that I could actually use when applying for internships.

AI helped me develop the extension, but I tested its functionality myself and used feedback from another international student to improve the user experience.

One specific example of improving AI-generated code was updating popup.html after receiving feedback from Olympia. The original popup did not explain what "Not specified" meant. I used AI to help update the HTML so that users would understand that missing information does not necessarily mean they are ineligible to apply.

[View the code improvement commit](https://github.com/azracengel/internship-sponsorship-checker/commit/db41f19)



## Manifest Permissions and Privacy

My Chrome extension uses Manifest V3 and requests minimal permissions to protect user privacy.

### activeTab

The activeTab permission allows the extension to temporarily access the currently active browser tab when the user interacts with the extension.

### Content Script

The content.js script is restricted to:

https://www.linkedin.com/jobs/*

This allows the extension to read LinkedIn job descriptions, identify relevant work authorization information, and highlight relevant sentences.

The content script does not run on unrelated websites.

### Privacy

The extension uses keyword-based analysis rather than an external AI API. It does not require API keys, account credentials, or access to all websites.

I chose to limit the permissions because the extension only needs to analyze LinkedIn job postings. This makes the extension more focused and protects user privacy.


## A Person and a Need

I wish my browser would identify and highlight visa sponsorship, CPT, OPT, and work authorization information when I am on LinkedIn Jobs.

I created this extension for myself, Azra Cengel, because as an international student at Babson College, I understand how difficult and time-consuming it can be to find internships that accept international students.

I wanted to create a tool that would make this process easier by helping me quickly identify relevant work authorization information without having to read through every job description.

I also asked my friend Olympia, who is an international student at Babson, to test the extension and provide feedback.

