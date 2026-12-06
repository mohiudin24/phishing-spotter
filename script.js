// Phishing Spotter - script.js
// Plain JavaScript, no libraries. How it works:
// 1. All 8 emails live in the EMAILS array below.
// 2. showEmail() fills the page with one email.
// 3. answer() checks the choice, updates score and streak, and shows feedback.
// 4. A 90-second timer runs per email. If it runs out, that email counts as wrong.
// 5. After email 8, showResults() shows the score, grade and what to review.

// --- The 8 simulated emails ---
// isPhishing: true = phishing, false = legitimate.
// clues: the exact red flags (for phishing) or trust signals (for legitimate).
const EMAILS = [
  {
    from: "MetroBank Security <security@metrobank-secure-alert.com>",
    subject: "URGENT: Your account will be locked in 24 hours",
    date: "6 Dec 2026, 09:14",
    body: "<p>Dear Customer,</p><p>We have detected unusual activity on your account. Your account will be locked in 24 hours unless you verify your identity now.</p><p><span class=\"fake-link\">Click here to verify your account</span></p><p>Do not ignore this message. Failure to act will result in permanent closure.</p><p>MetroBank Security Team</p>",
    isPhishing: true,
    explanation: "This is phishing. A real bank never threatens to lock your account in 24 hours and never asks you to verify through an email link.",
    clues: [
      "Generic greeting: 'Dear Customer' instead of your real name.",
      "Urgency and fear: 'locked in 24 hours' and 'permanent closure' to rush you.",
      "Sender domain is metrobank-secure-alert.com, not the bank's real domain.",
      "It asks you to click a link to verify your account. Go to the bank's app or website yourself instead."
    ]
  },
  {
    from: "Dr. Aisha Rahman <aisha.rahman@apu.edu.my>",
    subject: "CT043 Networking: assignment deadline reminder",
    date: "5 Dec 2026, 15:02",
    body: "<p>Dear Ghulam,</p><p>A friendly reminder that your Networking assignment is due on Monday, 8 December, at 11:59 pm. Please submit it through Moodle as usual.</p><p>If you have any questions, come to my office hours on Friday, or reply to this email.</p><p>Best regards,<br>Dr. Aisha Rahman<br>Lecturer, Asia Pacific University</p>",
    isPhishing: false,
    explanation: "This is legitimate. It comes from a real university address, uses your name, and asks for nothing sensitive.",
    clues: [
      "Sender domain is apu.edu.my, the university's real domain.",
      "It uses your real name and refers to a real module and deadline.",
      "No link, no attachment, and no request for a password or payment.",
      "The action is normal: submit on Moodle, the usual place."
    ]
  },
  {
    from: "SwiftParcel Delivery <tracking@swiftparcel-delivery.net>",
    subject: "Your parcel is held - pay RM 4.90 customs fee to release it",
    date: "4 Dec 2026, 11:40",
    body: "<p>Hello,</p><p>Your parcel could not be delivered. A customs fee of RM 4.90 is required to release it.</p><p><span class=\"fake-link\">Pay now: parcel-track-pay.xyz/release</span></p><p>Pay within 12 hours or your parcel will be returned to sender.</p>",
    isPhishing: true,
    explanation: "This is phishing. Delivery companies do not ask for a small fee by email with a short, strange link and a 12-hour deadline.",
    clues: [
      "No tracking number, no parcel details, and no sender name you recognise.",
      "A small fee is used to make paying feel harmless. Real customs fees are not collected this way.",
      "The payment link is parcel-track-pay.xyz, not the delivery company's real website.",
      "Urgency: 'pay within 12 hours or your parcel will be returned'."
    ]
  },
  {
    from: "HR Team, TechVision <careers@techvision-jobs.org>",
    subject: "You are hired! Remote job - RM 8,000 per month, start today",
    date: "3 Dec 2026, 18:25",
    body: "<p>Congratulations! You have been selected for a remote data entry job paying RM 8,000 per month. No interview is needed.</p><p>To start today, please reply with your bank account number and a copy of your ID card. A RM 150 registration fee is also required.</p><p>Reply quickly, only 3 positions are left.</p>",
    isPhishing: true,
    explanation: "This is phishing, and a job scam. No real employer hires without an interview, pays that much for data entry, and asks for bank details and a fee.",
    clues: [
      "Too good to be true: high pay, no interview, start today.",
      "It asks for your bank account number and a copy of your ID card by email.",
      "It asks for a RM 150 registration fee. Real employers never charge you to be hired.",
      "Pressure: 'only 3 positions are left'."
    ]
  },
  {
    from: "CloudDrive <notifications@clouddrive.com>",
    subject: "Sara Lee shared 'Group Project Notes.pdf' with you",
    date: "2 Dec 2026, 10:08",
    body: "<p>Hi Ghulam,</p><p>Sara Lee shared the file 'Group Project Notes.pdf' with you on CloudDrive.</p><p>You can open it from your CloudDrive account. If you do not want this file, you can ignore this email.</p><p>CloudDrive Team</p>",
    isPhishing: false,
    explanation: "This is legitimate. It is a normal file-sharing notification, from the real service, and it does not ask you to log in or pay.",
    clues: [
      "Sender domain is clouddrive.com, the real service domain.",
      "It names a real person you work with and a real file name.",
      "It does not ask for a password, a code, or payment.",
      "It tells you to open the file from your account, not from a link in the email."
    ]
  },
  {
    from: "Account Support <support@faceb00k-security.com>",
    subject: "Password reset requested - confirm now",
    date: "1 Dec 2026, 21:47",
    body: "<p>Hello,</p><p>A password reset was requested for your account. If this was not you, your account may be at risk.</p><p><span class=\"fake-link\">Confirm your password reset here</span></p><p>If you did not request this, click the link to secure your account immediately.</p>",
    isPhishing: true,
    explanation: "This is phishing. You did not request a reset, and the sender domain is a lookalike: faceb00k with zeros instead of the letter o.",
    clues: [
      "Lookalike domain: faceb00k-security.com, with zeros instead of the letter o.",
      "You did not request a password reset, so the email should not exist.",
      "It pushes you to click a link to 'secure your account'. A real reset email only helps if you asked for it.",
      "Generic greeting and vague wording, with no account details."
    ]
  },
  {
    from: "IT Helpdesk <helpdesk@university-supportdesk.com>",
    subject: "Action required: confirm your MFA code",
    date: "30 Nov 2026, 08:31",
    body: "<p>Dear Student,</p><p>Your multi-factor authentication (MFA) needs to be re-verified. Please reply to this email with the 6-digit code from your authenticator app.</p><p>Your account will be suspended if you do not reply within 1 hour.</p><p>IT Helpdesk</p>",
    isPhishing: true,
    explanation: "This is phishing. No real IT team ever asks you to reply with your MFA code. That code is the same as a password: never share it.",
    clues: [
      "It asks you to reply with your 6-digit MFA code. Never share a code with anyone, by email or chat.",
      "Sender domain is university-supportdesk.com, not the university's real domain.",
      "Threat and urgency: 'suspended if you do not reply within 1 hour'.",
      "Generic greeting: 'Dear Student'."
    ]
  },
  {
    from: "University Library <library@apu.edu.my>",
    subject: "Reminder: 2 books due back on Friday",
    date: "29 Nov 2026, 14:12",
    body: "<p>Dear Ghulam,</p><p>This is a friendly reminder that 2 books you borrowed are due back on Friday, 5 December.</p><p>You can renew them at the library counter or through the library portal. No payment is needed for this reminder.</p><p>Thank you,<br>University Library</p>",
    isPhishing: false,
    explanation: "This is legitimate. It is a simple reminder from the real library, with no link, no login request and no payment.",
    clues: [
      "Sender domain is apu.edu.my, the university's real domain.",
      "It uses your real name and gives specific, checkable details: 2 books, due Friday.",
      "No link to click and no password or payment requested.",
      "The action is normal: renew at the library counter or the library portal."
    ]
  }
];

// --- Game state ---
let currentIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let timeLeft = 90;
let timerId = null;
let answered = false;
let userAnswers = []; // true = user said phishing, false = user said legitimate

// --- Shortcuts to the page elements ---
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const resultsScreen = document.getElementById("resultsScreen");
const scoreValue = document.getElementById("scoreValue");
const streakValue = document.getElementById("streakValue");
const timerValue = document.getElementById("timerValue");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const feedbackBox = document.getElementById("feedbackBox");
const choiceRow = document.getElementById("choiceRow");

// --- Start the game ---
document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("phishingBtn").addEventListener("click", function () { answer(true); });
document.getElementById("legitBtn").addEventListener("click", function () { answer(false); });
document.getElementById("nextBtn").addEventListener("click", nextEmail);
document.getElementById("playAgainBtn").addEventListener("click", startGame);
document.getElementById("reviewAnswersBtn").addEventListener("click", function () {
  document.getElementById("answersReview").classList.toggle("hidden");
});

function startGame() {
  currentIndex = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  userAnswers = [];
  startScreen.classList.add("hidden");
  resultsScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  document.getElementById("answersReview").classList.add("hidden");
  updateScoreboard();
  showEmail();
}

function showEmail() {
  const email = EMAILS[currentIndex];
  answered = false;
  document.getElementById("emailFrom").textContent = email.from;
  document.getElementById("emailSubject").textContent = email.subject;
  document.getElementById("emailDate").textContent = email.date;
  document.getElementById("emailBody").innerHTML = email.body;
  feedbackBox.classList.add("hidden");
  feedbackBox.classList.remove("correct", "wrong");
  choiceRow.classList.remove("hidden");
  document.getElementById("phishingBtn").disabled = false;
  document.getElementById("legitBtn").disabled = false;
  progressText.textContent = "Email " + (currentIndex + 1) + " of " + EMAILS.length;
  progressFill.style.width = ((currentIndex) / EMAILS.length * 100) + "%";
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = 90;
  timerValue.textContent = timeLeft + "s";
  timerId = setInterval(function () {
    timeLeft--;
    timerValue.textContent = timeLeft + "s";
    if (timeLeft <= 0) {
      clearInterval(timerId);
      // Time ran out: treat it as a wrong answer, then show the feedback.
      if (!answered) {
        streak = 0;
        userAnswers.push(null); // null = no answer in time
        showFeedback(false, true);
      }
    }
  }, 1000);
}

function answer(userSaysPhishing) {
  if (answered) return; // ignore extra clicks after answering
  answered = true;
  clearInterval(timerId);
  userAnswers.push(userSaysPhishing);
  const email = EMAILS[currentIndex];
  const correct = userSaysPhishing === email.isPhishing;
  if (correct) {
    score++;
    streak++;
    if (streak > bestStreak) bestStreak = streak;
  } else {
    streak = 0;
  }
  updateScoreboard();
  showFeedback(correct, false);
}

function showFeedback(correct, timedOut) {
  const email = EMAILS[currentIndex];
  const title = document.getElementById("feedbackTitle");
  const text = document.getElementById("feedbackText");
  const heading = document.getElementById("cluesHeading");
  const list = document.getElementById("cluesList");
  if (timedOut) {
    title.textContent = "Time ran out - this was " + (email.isPhishing ? "phishing." : "legitimate.");
  } else if (correct) {
    title.textContent = "Correct! This was " + (email.isPhishing ? "phishing." : "legitimate.");
  } else {
    title.textContent = "Not quite - this was " + (email.isPhishing ? "phishing." : "legitimate.");
  }
  text.textContent = email.explanation;
  heading.textContent = email.isPhishing ? "Red flags to spot:" : "Trust signals to spot:";
  list.innerHTML = "";
  email.clues.forEach(function (clue) {
    const li = document.createElement("li");
    li.textContent = clue;
    list.appendChild(li);
  });
  feedbackBox.classList.remove("hidden");
  feedbackBox.classList.add(correct && !timedOut ? "correct" : "wrong");
  choiceRow.classList.add("hidden");
  document.getElementById("nextBtn").textContent = currentIndex === EMAILS.length - 1 ? "See my results" : "Next email";
  document.getElementById("nextBtn").focus();
}

function nextEmail() {
  currentIndex++;
  if (currentIndex >= EMAILS.length) {
    showResults();
  } else {
    showEmail();
  }
}

function updateScoreboard() {
  scoreValue.textContent = score + " / " + EMAILS.length;
  streakValue.textContent = streak;
}

function showResults() {
  clearInterval(timerId);
  gameScreen.classList.add("hidden");
  resultsScreen.classList.remove("hidden");
  progressFill.style.width = "100%";
  progressText.textContent = "Finished - 8 of 8";
  document.getElementById("finalScore").textContent = score + " / " + EMAILS.length;
  let grade, message;
  if (score === 8) { grade = "Grade: Excellent - Phishing Expert"; message = "A perfect score. You spotted every red flag and every trust signal."; }
  else if (score >= 6) { grade = "Grade: Good - Sharp Eye"; message = "Strong result. Review the ones you missed below, and the clues will stick."; }
  else if (score >= 4) { grade = "Grade: Fair - Keep Practising"; message = "You caught about half. Focus on sender domains, urgency and requests for codes or money."; }
  else { grade = "Grade: Beginner - Time to Train"; message = "Phishing is tricky, and that is exactly why training helps. Play again and read every clue."; }
  document.getElementById("finalGrade").textContent = grade;
  document.getElementById("finalMessage").textContent = message + " Best streak: " + bestStreak + " in a row.";
  // What to review: the topics from the emails the user got wrong or missed.
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";
  const topics = [];
  EMAILS.forEach(function (email, i) {
    if (userAnswers[i] !== email.isPhishing) {
      topics.push(email.subject);
    }
  });
  if (topics.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Nothing to review - you got them all right. Try to explain each clue to a friend, that is the best test.";
    reviewList.appendChild(li);
  } else {
    topics.forEach(function (topic) {
      const li = document.createElement("li");
      li.textContent = "Review: " + topic;
      reviewList.appendChild(li);
    });
  }
  // Full answer list for the review button.
  const answersList = document.getElementById("answersList");
  answersList.innerHTML = "";
  EMAILS.forEach(function (email, i) {
    const li = document.createElement("li");
    const user = userAnswers[i] === null ? "no answer (time ran out)" : (userAnswers[i] ? "Phishing" : "Legitimate");
    li.textContent = email.subject + " - Correct answer: " + (email.isPhishing ? "Phishing" : "Legitimate") + ". You said: " + user + ".";
    answersList.appendChild(li);
  });
}
