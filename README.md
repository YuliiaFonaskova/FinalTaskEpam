# Test Automation Project

## Stack
- WebdriverIO
- JavaScript
- Allure Reporter

## Setup

Install dependencies:

npm install

## Run tests

npm run wdio

## Generate Allure report

allure generate allure-results --clean

allure open

## Covered scenarios
- Login (valid / invalid / empty)
- Inventory page validation
- Product details validation
- Add / Remove item from cart
- Cart page validation
- Footer social links

## Features
- Page Object Model (POM)
- Cross-browser testing (Edge, Firefox)
- Mixed locators (CSS + XPath)
- Simple logging (console.log)