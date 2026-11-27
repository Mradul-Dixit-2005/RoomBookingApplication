# 🏨 Room Booking Application

A lightweight, responsive web application for hotel room reservations. Built for an Agile / Software Engineering lab demonstration of Git branching workflows, feature merges, and merge conflict resolution.

---

## 🌿 Git Branching Strategy

This repository demonstrates the industry-standard **GitFlow** branching model:

- **`main`**: Production-ready release branch.
- **`develop`**: Integration branch for ongoing feature developments.
- **`feature/*`**: Dedicated branches for individual features or improvements.

---

## 🚀 Execution & Git Workflow Demonstrated

1. **Repository Setup**: Initialized Git repository and connected to GitHub remote.
2. **Main Branch**: Initial commit with base hotel booking system.
3. **Develop Branch**: Created `develop` branch from `main`.
4. **Feature Branch 1 (`feature/discount-coupon`)**:
   - Added promo discount code functionality (`HOTEL10`).
   - Merged cleanly into `develop`.
5. **Feature Branch 2 & Merge Conflict Demonstration (`feature/complimentary-breakfast`)**:
   - Created branch modifying included guest perks in `app.js`.
   - Meanwhile, another update was committed to `develop` on the same line.
   - Merging `feature/complimentary-breakfast` into `develop` triggered a **Merge Conflict**.
   - Conflict was resolved by combining both features.
6. **Release**: Merged `develop` into `main` and pushed all branches to GitHub.

---

## 💻 How to Run Locally

Simply open `index.html` in any web browser:
```bash
# On Windows PowerShell
Start-Process index.html
```
