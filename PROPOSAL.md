# Mini Project 4 — Internship & Visa Sponsorship Checker

## What I Am Building

I wish my browser would highlight and explain visa sponsorship and CPT/OPT information when I am looking at internship postings on LinkedIn.

## Who It Is For

I am building this Chrome extension for myself as an international student at Babson College.

Since I am currently looking for internships, I spend a lot of time reading job descriptions and trying to understand whether companies accept international students. Sometimes the information about work authorization is difficult to find, and sometimes it is not mentioned at all.

I want to create an extension that makes this process easier and helps me identify important information without having to search through the entire job description.

## Where It Runs

The extension will run on LinkedIn job pages using the following match pattern:

`https://www.linkedin.com/jobs/*`

I chose LinkedIn because it is one of the websites I use when looking for internship opportunities. The extension does not need access to other websites.

## What the User Does

The user opens an internship posting on LinkedIn and clicks the Chrome extension icon.

The user then clicks an "Analyze Job Posting" button. The extension reads the visible job description and displays information related to visa sponsorship, CPT, OPT, and work authorization.

Relevant sentences will also be highlighted directly on the page.

## What It Does With That

The extension uses JavaScript to search the job description for keywords and phrases related to work authorization.

It identifies relevant statements and displays them in an organized format.

If the job description does not mention sponsorship, CPT, or OPT, the extension will display "Not specified" rather than making assumptions.

It will also suggest questions that the user could ask a recruiter.

I am not planning to use an AI model in the initial version because I want to first make sure that the extension can reliably read and process information from LinkedIn.

## Features

- Detect visa sponsorship information in job descriptions.
- Identify CPT and OPT mentions.
- Highlight relevant work authorization sentences directly on LinkedIn.
- Display an organized summary in the extension popup.
- Suggest recruiter questions when important information is missing.

## States and Their Tests

### Empty State

Test: Open a LinkedIn job posting and click the extension icon without clicking the analysis button.

Expected result: The popup should explain what the extension does and display an "Analyze Job Posting" button without showing previous or fake results.

### In Use State

Test: Open a LinkedIn internship posting containing work authorization information and click "Analyze Job Posting."

Expected result: The extension should display relevant sponsorship, CPT, and OPT information and highlight the matching sentences on the page.

### Unsupported Page State

Test: Open a website other than LinkedIn Jobs or open chrome://extensions and click the extension icon.

Expected result: The popup should explain that the extension only works on LinkedIn job pages.

### Invalid Input State

Test: Open a LinkedIn Jobs page without a readable job description and click "Analyze Job Posting."

Expected result: The extension should explain that no job description was found and ask the user to open an internship posting.

## What I Do Not Know Yet

I still need to figure out how to access job descriptions on LinkedIn using a Chrome extension and how to highlight specific sentences without changing the rest of the page.

I also need to understand how to connect the popup to the content script and make sure the extension works when the user switches between different job postings.

Finally, I need to test whether my keyword-based approach can distinguish between positive sponsorship statements, sponsorship restrictions, and information that is not specified.