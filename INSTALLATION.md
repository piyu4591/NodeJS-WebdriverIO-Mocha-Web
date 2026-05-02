# 🚀 Quick Installation Guide

## ⚡ 5-Minute Setup

### Step 1: Extract Files

```bash
unzip professional-mocha-framework.zip
cd professional-mocha-framework
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- WebdriverIO + Mocha
- API integration dependencies (axios, winston, fs-extra)
- Reporting tools (allure, json-reporter)
- Browser drivers (chromedriver)

### Step 3: Configure API Credentials

**Option A: Using .env file (Recommended)**

```bash
cp .env.example .env
# Edit .env file with your credentials
```

**Option B: Update directly in code**

Edit `helpers/APIHelper.js` (lines 19-22):

```javascript
this.apiBaseURL = process.env.API_BASE_URL || 'YOUR_API_URL';
this.apiToken = process.env.API_TOKEN || 'YOUR_TOKEN';
this.orgId = process.env.ORG_ID || 'YOUR_ORG_ID';
this.createdBy = process.env.CREATED_BY || 'YOUR_USER_ID';
```

### Step 4: Test Locally

```bash
npm test
```

You should see:
```
⚠️  Local run detected - Skipping API calls
💡 Set JENKINS_URL or BUILD_NUMBER environment variable to enable API tracking
```

Tests will run and pass locally! ✅

### Step 5: Setup Jenkins (Optional)

#### A. Create Jenkins Pipeline Job

1. Jenkins → New Item → Pipeline
2. Name: "WebdriverIO-Mocha-Tests"
3. Pipeline → Definition: "Pipeline script from SCM"
4. SCM: Git
5. Repository URL: Your repo URL
6. Branch: `*/main`
7. Script Path: `Jenkinsfile`

#### B. Configure Credentials

1. Jenkins → Credentials → System → Global credentials
2. Add Credentials → Secret text
3. ID: `api-token`
4. Secret: Your API token
5. Click "Create"

#### C. Run Pipeline

1. Open your pipeline job
2. Click "Build with Parameters"
3. Select options:
   - Browser: chrome
   - Environment: qa
   - Max Instances: 5
   - Headless: true
4. Click "Build"

API integration will automatically activate! 🎉

---

## 📁 Project Structure Overview

```
professional-mocha-framework/
├── config/
│   └── wdio.conf.js          # Main configuration
├── helpers/
│   └── APIHelper.js          # API integration
├── test/
│   ├── data/
│   │   └── testData.js       # Test data
│   ├── hooks/
│   │   └── api.hooks.js      # API hooks
│   ├── pageobjects/          # Page objects
│   │   ├── BasePage.js
│   │   ├── LoginPage.js
│   │   ├── ProductsPage.js
│   │   └── CartPage.js
│   └── specs/                # Test suites
│       ├── login.spec.js
│       ├── products.spec.js
│       └── cart.spec.js
├── Jenkinsfile               # Jenkins pipeline
└── package.json              # Dependencies
```

---

## 🎯 Quick Commands

```bash
# Run all tests
npm test

# Run in Chrome
npm run test:chrome

# Run in Firefox  
npm run test:firefox

# Run headless
npm run test:headless

# Run parallel (5 instances)
npm run test:parallel

# Generate Allure report
npm run report

# Clean results
npm run clean
```

---

## ✅ Verification Checklist

After installation, verify:

- [ ] `npm install` completed without errors
- [ ] `npm test` runs successfully
- [ ] Tests pass locally (with API calls skipped message)
- [ ] Page objects are accessible
- [ ] Test data loads correctly
- [ ] Screenshots directory created on failure
- [ ] .wdio-results directory created

---

## 🐛 Common Installation Issues

### Issue: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: ChromeDriver version mismatch

**Solution:**
```bash
# Install specific version
npm install chromedriver@120 --save-dev

# Or install latest
npm install chromedriver@latest --save-dev
```

### Issue: Permission denied

**Solution:**
```bash
# On Mac/Linux
sudo npm install

# Or fix npm permissions
sudo chown -R $(whoami) ~/.npm
```

---

## 📚 Next Steps

1. ✅ **Installation Complete** - Framework is ready!
2. 📖 **Read README.md** - Complete documentation
3. 🧪 **Write Your Tests** - Add tests in `test/specs/`
4. 🎨 **Customize** - Modify page objects as needed
5. 🚀 **Run in Jenkins** - Setup CI/CD pipeline

---

## 💡 Tips

- Start with `test/specs/login.spec.js` to understand test structure
- Check `test/pageobjects/` to see Page Object Model
- Use `test/data/testData.js` for centralized test data
- Screenshots saved on failure in `screenshots/` directory
- All results in `.wdio-results/` directory

---

## 🆘 Need Help?

Check the detailed **README.md** for:
- Complete API integration guide
- Detailed configuration options
- Troubleshooting section
- Best practices
- Code examples

---

**✨ You're all set! Happy Testing! ✨**
