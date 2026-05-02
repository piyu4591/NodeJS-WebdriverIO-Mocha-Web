# WebdriverIO-Mocha Professional Framework

## 🚀 Complete Production-Ready Test Automation Framework

Professional test automation framework built with WebdriverIO and Mocha, featuring Jenkins CI/CD integration with API tracking.

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)]()
[![WebdriverIO](https://img.shields.io/badge/WebdriverIO-8.27.0-orange)]()
[![Mocha](https://img.shields.io/badge/Mocha-10.2.0-brown)]()
[![License](https://img.shields.io/badge/license-MIT-blue)]()

---

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Jenkins Integration](#-jenkins-integration)
- [API Integration](#-api-integration)
- [Page Object Model](#-page-object-model)
- [Writing Tests](#-writing-tests)
- [Reporting](#-reporting)
- [Best Practices](#-best-practices)
- [Troubleshooting](#-troubleshooting)
- [Author](#-author)

---

## ✨ Features

### Core Features
- ✅ **WebdriverIO** - Modern E2E testing framework
- ✅ **Mocha** - Feature-rich JavaScript test framework
- ✅ **Page Object Model** - Maintainable and scalable test structure
- ✅ **Jenkins Integration** - Complete CI/CD pipeline
- ✅ **API Integration** - Automatic test execution tracking
- ✅ **Parallel Execution** - Run tests concurrently
- ✅ **Multiple Browsers** - Chrome, Firefox, Edge support
- ✅ **Headless Mode** - CI-friendly execution
- ✅ **Professional Logging** - Winston-based structured logging

### Reporting & Documentation
- 📊 **Allure Reports** - Beautiful HTML reports
- 📈 **JSON Reports** - Structured test results
- 📸 **Screenshot on Failure** - Automatic failure capture
- 📝 **Detailed Logging** - Step-by-step execution logs

### Test Management
- 🎯 **Test Data Management** - Centralized test data
- 🔄 **Automatic Retries** - Flaky test handling
- ⏱️  **Duration Tracking** - Performance monitoring
- 🏃 **Worker Process Support** - True parallel execution

---

## 📁 Project Structure

```
professional-mocha-framework/
├── config/
│   └── wdio.conf.js              # WebdriverIO configuration
├── helpers/
│   └── APIHelper.js              # API integration helper
├── test/
│   ├── data/
│   │   └── testData.js           # Test data and constants
│   ├── hooks/
│   │   └── api.hooks.js          # Mocha lifecycle hooks
│   ├── pageobjects/
│   │   ├── BasePage.js           # Base page with common methods
│   │   ├── LoginPage.js          # Login page object
│   │   ├── ProductsPage.js       # Products page object
│   │   └── CartPage.js           # Cart page object
│   └── specs/
│       ├── login.spec.js         # Login test suite
│       ├── products.spec.js      # Products test suite
│       └── cart.spec.js          # Cart test suite
├── .gitignore                    # Git ignore rules
├── .env.example                  # Environment variables template
├── Jenkinsfile                   # Jenkins pipeline configuration
├── package.json                  # NPM dependencies
└── README.md                     # This file
```

---

## 🔧 Prerequisites

- **Node.js** >= 18.0.0
- **NPM** >= 9.0.0
- **Chrome** (for default browser) or **Firefox/Edge**
- **Git** (for version control)
- **Java** (optional, for Allure reports)

---

## 📦 Installation

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd professional-mocha-framework
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Environment Variables (Optional)

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 4. Verify Installation

```bash
npm test
```

---

## ⚙️ Configuration

### Environment Variables

Create `.env` file:

```bash
# API Configuration
API_BASE_URL=https://your-api.com
API_TOKEN=your_token_here
ORG_ID=your_org_id
CREATED_BY=your_user_id

# Test Configuration
BASE_URL=https://www.saucedemo.com
BROWSER=chrome
MAX_INSTANCES=5
HEADLESS=false
LOG_LEVEL=info
TEST_ENV=qa
```

### API Credentials

Update `helpers/APIHelper.js`:

```javascript
this.apiBaseURL = process.env.API_BASE_URL || 'YOUR_API_URL';
this.apiToken = process.env.API_TOKEN || 'YOUR_TOKEN';
this.orgId = process.env.ORG_ID || 'YOUR_ORG_ID';
this.createdBy = process.env.CREATED_BY || 'YOUR_USER_ID';
```

---

## 🚀 Usage

### Local Execution

#### Run All Tests
```bash
npm test
```

#### Run Specific Browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:edge
```

#### Run in Headless Mode
```bash
npm run test:headless
```

#### Run in Parallel
```bash
npm run test:parallel
```

### Execution Options

```bash
# Custom browser
BROWSER=firefox npm test

# Custom parallelism
MAX_INSTANCES=10 npm test

# Headless mode
HEADLESS=true npm test

# Custom base URL
BASE_URL=https://staging.example.com npm test
```

---

## 🏗️ Jenkins Integration

### Pipeline Setup

1. **Create New Pipeline Job**
   - New Item → Pipeline
   - Name: "WebdriverIO-Mocha-Tests"

2. **Configure SCM**
   - Pipeline → Definition: "Pipeline script from SCM"
   - SCM: Git
   - Repository URL: `<your-repo-url>`
   - Branch: `*/main`
   - Script Path: `Jenkinsfile`

3. **Configure Credentials**
   - Credentials → Add → Secret text
   - ID: `api-token`
   - Secret: Your API token

4. **Run Pipeline**
   - Build with Parameters
   - Select browser, environment, etc.
   - Click "Build"

### Pipeline Parameters

| Parameter | Options | Description |
|-----------|---------|-------------|
| BROWSER | chrome/firefox/edge | Browser to run tests |
| ENVIRONMENT | qa/staging/prod | Test environment |
| MAX_INSTANCES | 1/3/5/10 | Parallel execution |
| HEADLESS | true/false | Headless mode |

---

## 📡 API Integration

### How It Works

The framework automatically tracks test execution through API calls:

**1. Before All Tests (API-1)**
- Creates pipeline run in backend
- Captures Jenkins metadata
- Returns Pipeline Run ID

**2. After Each Test (API-3)**
- Creates test case record
- Tracks test status and duration
- Links to pipeline run

**3. After All Tests (API-4)**
- Updates pipeline run with final results
- Sends total, passed, failed counts
- Marks pipeline complete

### API Flow

```
┌─────────────────────────────────────────┐
│   Mocha beforeAll Hook                  │
│   └─> API-1: Create Pipeline Run        │
│        ✅ Returns Pipeline Run ID        │
└─────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│   Mocha beforeEach Hook                 │
│   └─> Mark test start time              │
└─────────────────────────────────────────┘
                  │
                  ▼
         ┌──────────────┐
         │  Test Runs   │
         └──────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│   Mocha afterEach Hook                  │
│   └─> API-3: Create Test Case           │
│        ✅ Returns Test Case ID           │
└─────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│   Mocha afterAll Hook                   │
│   └─> API-4: Update Pipeline Run        │
│        ✅ Final status & counts          │
└─────────────────────────────────────────┘
```

### Environment Detection

```javascript
this.isJenkins = process.env.JENKINS_URL !== undefined || 
                process.env.BUILD_NUMBER !== undefined;
```

- **Local**: API calls automatically skipped
- **Jenkins**: API calls execute automatically

---

## 📄 Page Object Model

### BasePage

Common methods for all pages:

```javascript
const BasePage = require('./BasePage');

// Usage in tests
await BasePage.click(element);
await BasePage.setValue(element, 'value');
await BasePage.getText(element);
```

### Page Objects

#### LoginPage
```javascript
const LoginPage = require('../pageobjects/LoginPage');

await LoginPage.open();
await LoginPage.login('username', 'password');
await LoginPage.getErrorMessage();
```

#### ProductsPage
```javascript
const ProductsPage = require('../pageobjects/ProductsPage');

await ProductsPage.addProductToCart(0);
await ProductsPage.getCartCount();
await ProductsPage.sortBy('lohi');
```

#### CartPage
```javascript
const CartPage = require('../pageobjects/CartPage');

await CartPage.getCartItemCount();
await CartPage.removeItem(0);
await CartPage.checkout();
```

---

## 📝 Writing Tests

### Basic Test Structure

```javascript
const { expect } = require('chai');
const LoginPage = require('../pageobjects/LoginPage');
const testData = require('../data/testData');

describe('Feature Name', () => {

    beforeEach(async () => {
        // Setup before each test
        await LoginPage.open();
    });

    it('should do something', async () => {
        // Test implementation
        await LoginPage.login('user', 'pass');
        
        // Assertions
        expect(result).to.be.true;
    });

});
```

### Using Test Data

```javascript
const testData = require('../data/testData');

const user = testData.validUsers.standard;
await LoginPage.login(user.username, user.password);
```

### Assertions

```javascript
const { expect } = require('chai');

// Boolean assertions
expect(isDisplayed).to.be.true;
expect(isHidden).to.be.false;

// String assertions
expect(text).to.equal('Expected');
expect(text).to.include('substring');

// Number assertions
expect(count).to.equal(5);
expect(price).to.be.above(10);
```

---

## 📊 Reporting

### Allure Reports

```bash
# Generate and open report
npm run report
```

Allure report includes:
- Test execution timeline
- Test case details
- Screenshots on failure
- Execution statistics
- Historical trends

### JSON Reports

Located in `.wdio-results/` directory:
- `results-*.json` - Test results per worker
- `.test-cases.json` - Test case tracking

### Screenshots

Automatically captured on test failure:
- Location: `screenshots/`
- Format: `FAILED_TestName_Timestamp.png`

---

## 🎯 Best Practices

### 1. Page Objects

✅ **DO:**
- Keep selectors in page objects
- Use descriptive method names
- Return values when needed
- Use BasePage methods

❌ **DON'T:**
- Access selectors directly in tests
- Mix business logic in page objects
- Use hard-coded waits

### 2. Test Structure

✅ **DO:**
- One assertion per test (when possible)
- Use descriptive test names
- Group related tests with `describe`
- Clean up after tests

❌ **DON'T:**
- Create test dependencies
- Mix setup in test code
- Use console.log for debugging

### 3. Test Data

✅ **DO:**
- Centralize test data
- Use constants for static values
- Separate valid/invalid data

❌ **DON'T:**
- Hard-code test data in tests
- Mix test data with test logic

### 4. Selectors

✅ **DO:**
- Use stable selectors (ID, data-test attributes)
- Avoid CSS selectors when possible
- Document complex selectors

❌ **DON'T:**
- Use generated class names
- Rely on absolute XPath

---

## 🐛 Troubleshooting

### Common Issues

#### 1. API-3 Skipped: No Pipeline Run ID

**Cause**: Worker processes can't access Pipeline Run ID

**Solution**: Already fixed! Uses `process.env.PIPELINE_RUN_ID`

#### 2. Tests Running but No API Calls

**Cause**: Not running in Jenkins environment

**Solution**:
```bash
export BUILD_NUMBER=1
npm test
```

#### 3. ChromeDriver Version Mismatch

**Cause**: Chrome browser version doesn't match ChromeDriver

**Solution**:
```bash
npm install chromedriver@latest --save-dev
```

#### 4. Element Not Found

**Cause**: Timing issue or incorrect selector

**Solution**:
- Increase wait timeout in `wdio.conf.js`
- Use explicit waits: `await element.waitForDisplayed()`
- Verify selector is correct

#### 5. Tests Pass Locally but Fail in Jenkins

**Cause**: Environment differences

**Solution**:
- Check headless mode compatibility
- Verify base URL configuration
- Check browser version in Jenkins

### Debug Mode

Enable detailed logging:

```bash
LOG_LEVEL=debug npm test
```

---

## 📚 Additional Resources

### Documentation
- [WebdriverIO Docs](https://webdriver.io/docs/gettingstarted)
- [Mocha Docs](https://mochajs.org/)
- [Chai Assertions](https://www.chaijs.com/)

### Useful Commands

```bash
# Clean all results
npm run clean

# Lint tests
npm run lint

# Format code
npm run format
```

---

## 👨‍💻 Author

**AGS - Technology Consulting**  

---

## 📄 License

MIT License - Free to use and modify

---

## 🙏 Acknowledgments

- WebdriverIO Community
- Mocha Framework
- Sauce Labs for SauceDemo test site

---

## 📝 Changelog

### Version 1.0.0 (2025-12-19)
- ✨ Initial release
- ✅ Complete framework setup
- ✅ Jenkins integration
- ✅ API integration
- ✅ Page Object Model
- ✅ Comprehensive test suites
- ✅ Allure reporting
- ✅ Professional documentation

---

## 🔮 Roadmap

- [ ] Add TypeScript support
- [ ] Mobile testing (Appium)
- [ ] API testing integration
- [ ] Visual regression testing
- [ ] Database validation
- [ ] Performance testing
- [ ] Accessibility testing

---

**⭐ If you find this framework helpful, please star the repository!**
