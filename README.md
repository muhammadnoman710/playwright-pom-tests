# Playwright Automation (POM + OOP)

This repository demonstrates **UI test automation using Playwright with TypeScript**, following **Page Object Model (POM)** and **core Object-Oriented Programming (OOP)** principles.  
The project is intentionally kept simple while maintaining **clean architecture, scalability, and professional standards** suitable for real-world automation frameworks.


## 🚀 Tech Stack

- Playwright
- TypeScript
- Playwright Test Runner
- Page Object Model (POM)
- Object-Oriented Programming (OOP)


## 🧠 Concepts Demonstrated

- Encapsulation of locators and actions
- Abstraction of page interactions
- Inheritance using a shared base page
- Separation of concerns between tests and page objects
- Dynamic handling (no hardcoding)
- Parallel-safe test execution
- Stable locator strategies


## 📁 Project Structure

├── models
│ ├── BasePage.ts # Common reusable page actions
│ └── DropdownPage.ts # Page Object for Dropdown functionality
│
├── tests
│ └── dropdown.spec.ts # Test scenarios
│
├── playwright.config.ts
├── package.json
├── README.md


## 🧩 OOP Principles Applied

### Encapsulation
All locators and UI actions are private to the page object and not exposed to test files.


### Abstraction
Tests interact with pages through meaningful methods such as `selectFruit()` instead of raw locators.


### Inheritance
`DropdownPage` extends `BasePage` to reuse shared navigation logic.


### Single Responsibility
- Page classes handle **UI actions**
- Test files handle **test flow and assertions**


## 🌍 Application Under Test

- https://letcode.in/test



## ⚙️ Setup Instructions

### 1️⃣ Install dependencies

npm install

### 2️⃣Install Playwrigt browsers

npx playwright install

▶️ Running Tests

Run all tests:

npx playwright test

Run tests in headed mode:

npx playwright test --headed


View HTML report:

npx playwright show-report




📌 Why This Project

This project is created to:

Learn Playwright with TypeScript
Apply real-world automation architecture
Practice OOP concepts in test automation
Maintain clean and readable test code

Serve as a portfolio-ready example for QA Automation roles

👤 Author

Muhammad Noman
QA Automation Engineer
Playwright | TypeScript | POM | OOP