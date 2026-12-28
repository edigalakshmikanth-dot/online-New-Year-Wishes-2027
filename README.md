# New Year Wishes 2027

A beginner-friendly personalized greeting card website built with HTML, CSS and Vanilla JavaScript.

## Project files

- `index.html` — page structure
- `style.css` — black-and-gold design and responsive layout
- `script.js` — name personalization, PNG download and WhatsApp sharing
- `assets/images/new-year-2027.webp` — your selected New Year hero image

## Run in VS Code

1. Extract the ZIP file.
2. Open the `New-Year-Wishes-2027` folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html`.
5. Choose **Open with Live Server**.

You can also open `index.html` directly in a browser, but Live Server is recommended while editing.

## Deploy free with GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new public repository, for example `new-year-wishes-2027`.
3. Upload the project files and folders. Make sure `index.html` is in the repository root.
4. Open the repository's **Settings**.
5. Select **Pages** from the left menu.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then click **Save**.
8. Wait a few minutes. GitHub will show your public website URL in the Pages section.

Whenever you update the code, commit and push the changes to GitHub; Pages will publish the update.

## Notes

- The greeting card name is created in the visitor's browser. No account or database is needed.
- WhatsApp sharing opens WhatsApp with the personalized text. The visitor chooses the contact and sends it.
- PNG download uses the html2canvas library from a CDN, so an internet connection is needed for that feature.
- Google Fonts and the uploaded hero image are loaded by the website. Keep the `assets` folder when deploying.
