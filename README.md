# BlindForces: The Ultimate ICPC Simulator for Codeforces

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-green)
![Tech Stack](https://img.shields.io/badge/tech-Vanilla_JS-yellow)
[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Available-4285F4?logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore/detail/your-extension-id-here)

<p align="center">
  <!-- 📸 Placeholder: Insert your 128x128 SVG/PNG Logo here -->
  <img src="resources/icon.png" alt="BlindForces Logo" width="150"/>
</p>

> A zero-lag, fully customizable browser extension that transforms Codeforces into a strict, high-pressure ICPC regional environment. Train without the crutches.

## 🚀 The Problem & The Solution
Competitive programming platforms provide immediate feedback, exact execution metrics, and detailed compilation errors. While great for learning, this creates bad habits for actual regional ICPC contests where feedback is delayed, test cases are hidden, and compiler logs are unavailable. 

**BlindForces** bridges this gap. It is a lightweight extension that intercepts Codeforces DOM updates in real-time, enforcing a strict blackout of leaderboards, live metrics, and hints to simulate an authentic contest environment.

<p align="center">
  <!-- 📸 Placeholder: Insert a 5-second GIF here showing a submission turning into the "Running..." delay state -->
  <img src="resources/demo.gif" alt="BlindForces Demo" width="300"/>
</p>

---

## ✨ Features & Capabilities

BlindForces is divided into three customizable modules accessible via a sleek, Dark/Light mode supported dashboard.

### 🛡️ 1. Information Blackout
Removes visual hints and statistics to prevent psychological anchoring and spoilers.
*   **Hide Standings & Solves:** Vaporizes leaderboards and participant solve counts.
*   **Hide Tags & Ratings:** Removes problem topics and difficulty ratings.
*   **Hide Limit Specs:** Hides Time and Memory limits from problem statements.
*   **Hide Blogs & Editorials:** Strips out all contest-related tutorial links and side attachments.

### ⏱️ 2. Contest Simulation
Manipulates the status table to mimic live regional ICPC servers.
*   **Server Queue Delay:** Enforces a randomized 1-to-5-minute "Running..." delay on all new submissions, overriding live AJAX updates.
*   **Strict ICPC Verdicts:** 
    *   Strips test case numbers from verdicts (e.g., *Wrong answer on test 4* → *Wrong Answer*).
    *   Hides execution time (ms) and memory consumed (MB).
    *   Silences the compiler by vaporizing `<a href>` links to compilation error logs.

### 🔒 3. Hardcore Enforcers
Restricts UI interactions to force better local coding habits.
*   **Block Others' Submissions:** Redirects away from other users' submission history pages.
*   **Lock Source Code URLs:** Disables the ability to view the source code of past submissions.
*   **Force File Upload:** Completely removes the inline text editor, forcing you to code locally and upload files.
*   **Strict ICPC Languages:** Filters the submission dropdown to only allow standard C++, Java, Kotlin, and Python 3.

---

## 🛠️ Technical Architecture

BlindForces relies entirely on pure Vanilla JavaScript to maintain a zero-dependency, ultra-fast execution environment. 

*   **Zero-Lag CSS Injection:** Uses `document_start` execution to inject neutralizing CSS before the Codeforces DOM paints, completely eliminating screen flickering.
*   **Recursive DOM Tracking:** Implements a highly optimized, recursive `MutationObserver` to intercept and manipulate elements that Codeforces dynamically destroys and replaces via AJAX.
*   **State Management:** Utilizes the `chrome.storage.local` API seamlessly synced with a custom-built, theme-aware UI dashboard.

---

## 📥 Installation

### Option 1: Chrome Web Store (Recommended)
You can easily install the official release directly from the Chrome Web Store:
👉 **[Get BlindForces on the Chrome Web Store](https://chrome.google.com/webstore/detail/your-extension-id-here)**

### Option 2: Manual Installation (Developer Mode)
If you want to view the source code or install the development build locally on Chromium-based browsers:

1. Clone this repository to your local machine:
   ~~~bash
   git clone https://github.com/Mo-Shams/Blindforces.git
   ~~~
2. Open Chrome (or Edge/Brave) and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** in the top left.
5. Select the `src` folder located inside the cloned directory.
6. Pin the extension to your toolbar, click the icon, and configure your gauntlet!

---

## 👨‍💻 Developer & Contact

**Developed by Mohamed Shams**

*   **LinkedIn:** [Mohamed Shams](https://www.linkedin.com/in/mohamedshams01/)
*   **Email:** [mohamedshamsc@gmail.com](mailto:mohamedshamsc@gmail.com)

---

*© 2026 Mohamed Shams. All rights reserved.*