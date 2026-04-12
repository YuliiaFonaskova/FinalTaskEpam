# Test Automation Project

This project contains automated UI tests for SauceDemo using WebdriverIO.
The focus is on dynamic content validation and product verification.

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

allure generate ./allure-results --clean

allure open

## Covered scenarios

- Login (valid / invalid / empty)
- Inventory page validation
- Product details validation (price, description, add to cart)
- Add item to cart
- Cart page validation
- Footer social links

## Features

- Page Object Model (POM)
- Cross-browser testing (Edge, Firefox)
- Parallel execution
- Mixed locators (CSS + XPath)
- Dynamic product selection (parameterized tests)

## Logging

A custom logger is implemented to improve readability and structure of logs.
The logger is a simple utility class that wraps `console.log` and adds a `[TEST]` prefix to each message.
