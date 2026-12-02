# Spam Email Filter

A simple web application built with HTML, CSS, and vanilla JavaScript that checks whether an email is likely **Spam** or **Not Spam**.

## How It Works
The filter checks the subject and email body against common spam indicators:
- Flagged keywords and phrases (e.g., *urgent*, *winner*, *verify your account*)
- Excessive exclamation marks
- Heavy use of ALL-CAPS words
- Multiple links and money amounts

## Project Structure
```
spam-email-detector/
├── index.html   # Main webpage layout
├── style.css    # Clean, simple styling
├── script.js    # Detection logic
└── README.md    # Project documentation
```

## How to Run
1. Download or clone this repository.
2. Open `index.html` in any web browser.
3. To host on GitHub Pages, push the files to a GitHub repository and enable **Pages** under **Settings > Pages**.
