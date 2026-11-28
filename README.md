# Ahmad Khan — Portfolio Website

A responsive personal portfolio website for Ahmad Khan, built with HTML5, CSS3, and vanilla JavaScript.

## Project structure

```text
ahmad-portfolio/
├── assets/
│   ├── images/
│   └── icons/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technologies

- HTML5
- CSS3
- JavaScript (vanilla)
- Google Fonts (Inter, loaded externally)

No frontend framework or build process is required.

## Run locally

1. Extract the project ZIP.
2. Open `index.html` in a modern web browser.

For local development, you can also open the folder in a code editor and use its simple local preview/server feature. The site does not require a backend to display.

## Current content and limitations

- The portfolio includes Home, About, Skills, Projects, Education, Learning Journey, and Contact sections.
- The profile photo is intentionally a placeholder until Ahmad supplies a photograph.
- The Projects section uses an honest empty state because project names, descriptions, screenshots, and links have not yet been provided.
- The LinkedIn section says it is not available yet. No email address has been invented.
- The contact form performs client-side validation only. It does **not** send or store messages. An email service or backend must be configured before enabling message delivery.
- The GitHub profile link is `https://www.github.com/ahamdkhan-ak`.

## Accessibility and interaction notes

- Mobile navigation exposes its expanded state to assistive technology and can be closed with Escape.
- Form validation exposes invalid state and associates field error text with each field.
- Visible keyboard focus styles are provided.
- Reduced-motion preferences are respected by the animation styles and JavaScript.

## Deploy with GitHub Pages

1. Sign in to GitHub and create a new repository named `ahmad-portfolio` (or another name you choose).
2. Keep the repository public if you plan to use GitHub Pages on a plan that requires public repositories.
3. Upload the contents of this project folder to the repository's root. Make sure `index.html`, `style.css`, and `script.js` are at the root level.
4. Open the repository's **Settings**.
5. Select **Pages** in the sidebar.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select the `main` branch and `/ (root)` folder, then save.
8. Wait for GitHub Pages to publish the site. GitHub will display the published URL in the Pages settings.

Do not add secrets, passwords, or private credentials to this repository.

## Before publishing

- Replace the profile photo placeholder only after the real photo is supplied.
- Add project cards only after real project details and links are provided.
- Confirm all personal links and content.
- If you want the contact form to deliver messages, configure a trusted form service or backend and update the form implementation accordingly.
