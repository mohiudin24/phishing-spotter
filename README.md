# Phishing Spotter

An interactive phishing-awareness training game. Read 8 simulated emails, decide if each one is phishing or legitimate, and learn the exact red flags or trust signals for every email.

**Built by:** Ghulam Mohiuddin

**Level:** First-year beginner to intermediate. HTML, CSS and JavaScript only, no frameworks, no backend, no database, no photos.

## Safety first

Every email in this game is fictional and simulated for training only. The senders, banks and companies do not exist. The links inside the emails are fake: they are plain text spans, not real links, and clicking them does nothing. Never click a link in a real suspicious email. Check the sender first.

## What it does

- 8 simulated emails: a mix of phishing and legitimate, covering a bank, a university, a delivery, a job offer, cloud storage, a password reset, IT support, and a library reminder.
- For each email, choose **Phishing** or **Legitimate**, then get instant feedback with the exact clues explained.
- Score, current streak, and a progress bar, so you can see how you are doing.
- A 90-second timer per email. If time runs out, that email counts as wrong and the feedback still shows the clues. The timer is there to keep you focused, not to punish you.
- A results screen with your score out of 8, a grade, your best streak, a list of the emails to review, a Play Again button, and a Review My Answers button that lists all 8 emails with the correct answer and your answer.
- Dark cyber theme with glass cards, responsive on phone and desktop, real buttons you can use with a keyboard, and reduced-motion support.

## The 8 scenarios in brief

1. **Bank account locked (phishing)** - urgent threat, generic greeting, wrong sender domain, link to verify.
2. **University assignment reminder (legitimate)** - real university domain, your name, no link or password request.
3. **Parcel held, pay a fee (phishing)** - small fee, strange payment link, no tracking number, 12-hour deadline.
4. **Job offer, hired instantly (phishing)** - too-good pay, no interview, asks for bank details and a registration fee.
5. **Cloud file shared (legitimate)** - real service domain, a named colleague, no password or payment asked.
6. **Password reset you did not ask for (phishing)** - lookalike domain with zeros instead of the letter o.
7. **IT helpdesk asks for your MFA code (phishing)** - never share a 6-digit code with anyone, by email or chat.
8. **Library books due (legitimate)** - real university domain, specific details, no link or payment.

## How to run it

No installation needed. Open `index.html` in a browser, or serve the folder with Python:

```bash
python3 -m http.server 8000
```

Then open http://127.0.0.1:8000 in your browser.

## Files

- `index.html` - the structure: start screen, game screen with the email card and choice buttons, feedback box, and results screen.
- `style.css` - the dark cyber theme, glass cards, buttons, feedback colours, and the phone layout.
- `script.js` - the game logic, plain JavaScript only.
- `README.md` - this file.

## How it works

1. **HTML** gives the page its structure: header with the scoreboard, a progress bar, three screens, and a footer.
2. **CSS** gives it the look. Colours are defined once in `:root`. The feedback box turns green for a correct answer and red for a wrong one. A media query stacks the buttons on small screens.
3. **JavaScript** runs the game. All 8 emails live in one `EMAILS` array, each with sender, subject, body, the correct answer, an explanation, and a list of clues. `showEmail()` fills the page with one email, `answer()` checks the choice and updates the score and streak, `showFeedback()` fills in the explanation and clues, and `showResults()` works out the grade and the review list. A `setInterval` timer counts down 90 seconds per email.

## What I learned building this

- HTML: semantic structure, sections, buttons, and `aria-live` so feedback is announced.
- CSS: variables, flexbox, gradients, glass cards with `backdrop-filter`, and responsive design.
- JavaScript: arrays of objects, `getElementById`, `addEventListener`, `setInterval` for the timer, `createElement` for the clue lists, and keeping score and streak in variables.
- Cybersecurity: how to spot phishing - check the sender domain, watch for urgency and generic greetings, never share a code or password, and never click a link in a suspicious email.

## For LinkedIn

**Project title:** Phishing Spotter - Interactive Phishing-Awareness Training Game

**Description to paste on LinkedIn:**
Built an interactive phishing-awareness training game in HTML, CSS and JavaScript only, no frameworks. It shows 8 simulated emails (bank, university, delivery, job, cloud storage, password reset, IT support and library), the player chooses Phishing or Legitimate, and gets instant feedback with the exact red flags or trust signals explained. It has a score, streak, progress bar, a 90-second timer per email, and a results screen with a grade, a review list and a Play Again button. All emails are fictional and all links are fake and safe, for training only.

**Skills:** HTML, CSS, JavaScript, Cybersecurity Awareness, Phishing Detection, Responsive Design
