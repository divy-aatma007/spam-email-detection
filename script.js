const spamPhrases = [
  "act now",
  "winner",
  "won",
  "lottery",
  "prize",
  "free money",
  "100% free",
  "urgent",
  "verify your account",
  "suspended",
  "click here",
  "claim now",
  "limited time",
  "risk free",
  "congratulations",
  "credit card",
  "bank account",
  "wire transfer",
  "investment opportunity",
  "guaranteed",
  "no obligation",
  "unsubscribe"
];

const subjectInput = document.getElementById("subject");
const bodyInput = document.getElementById("body");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const resultBox = document.getElementById("resultBox");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const reasonsList = document.getElementById("reasonsList");

function analyzeEmail() {
  const subject = subjectInput.value.trim();
  const body = bodyInput.value.trim();

  if (!subject && !body) {
    alert("Please enter an email subject or body first.");
    return;
  }

  const fullText = (subject + " " + body).toLowerCase();
  let score = 0;
  const reasons = [];

  // 1. Check for common spam keywords/phrases
  const matchedWords = [];
  spamPhrases.forEach((phrase) => {
    if (fullText.includes(phrase)) {
      score += 2;
      matchedWords.push(phrase);
    }
  });

  if (matchedWords.length > 0) {
    reasons.push("Contains flagged words/phrases: " + matchedWords.slice(0, 5).join(", "));
  }

  // 2. Check for excessive exclamation marks
  const exclamationCount = (subject + body).split("!").length - 1;
  if (exclamationCount >= 3) {
    score += 2;
    reasons.push("Uses multiple exclamation marks (" + exclamationCount + " found)");
  }

  // 3. Check for ALL CAPS words
  const words = (subject + " " + body).split(/\s+/);
  const capsWords = words.filter((w) => w.length >= 4 && w === w.toUpperCase() && /[A-Z]/.test(w));
  if (capsWords.length >= 3) {
    score += 2;
    reasons.push("Contains several ALL-CAPS words");
  }

  // 4. Check for links or suspicious URLs
  const urlMatches = fullText.match(/https?:\/\/|www\./g);
  if (urlMatches && urlMatches.length >= 2) {
    score += 2;
    reasons.push("Contains multiple web links");
  }

  // 5. Check for money symbols
  if (/[\$₹€£]\s*\d+/.test(fullText)) {
    score += 2;
    reasons.push("Mentions specific money amounts");
  }

  // Render result
  reasonsList.innerHTML = "";
  resultBox.classList.remove("hidden", "spam", "clean");

  if (score >= 4) {
    resultBox.classList.add("spam");
    resultTitle.textContent = "Spam Detected";
    resultText.textContent = "This email looks like spam based on common patterns.";
    reasons.forEach((reason) => {
      const li = document.createElement("li");
      li.textContent = reason;
      reasonsList.appendChild(li);
    });
  } else {
    resultBox.classList.add("clean");
    resultTitle.textContent = "Not Spam";
    resultText.textContent = "This email looks like a normal message.";
    if (reasons.length > 0) {
      reasons.forEach((reason) => {
        const li = document.createElement("li");
        li.textContent = "Minor note: " + reason;
        reasonsList.appendChild(li);
      });
    }
  }
}

checkBtn.addEventListener("click", analyzeEmail);

clearBtn.addEventListener("click", () => {
  subjectInput.value = "";
  bodyInput.value = "";
  resultBox.classList.add("hidden");
  reasonsList.innerHTML = "";
});

document.getElementById("sampleSpam").addEventListener("click", () => {
  subjectInput.value = "URGENT: You WON a $1000 Prize!!!";
  bodyInput.value = "Congratulations! Click here right now to claim your FREE MONEY before this limited time offer expires. Verify your bank account details at http://example-prize-claim.com today!";
  resultBox.classList.add("hidden");
});

document.getElementById("sampleHam").addEventListener("click", () => {
  subjectInput.value = "Project submission update";
  bodyInput.value = "Hi team, I have uploaded the latest files to our shared folder. Please review them before our meeting tomorrow at 11 AM. Thanks, Rahul.";
  resultBox.classList.add("hidden");
});
