/**
 * WebdriverIO Configuration
 * Professional Mocha Framework with Jenkins API Integration
 * @version 1.0.0
 */

require('dotenv').config();

exports.config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    
    //
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        '../test/specs/**/*.spec.js'
    ],
        
        // Patterns to exclude
    exclude: [
        '../test/specs/**/*.skip.js'
    ],
    
    //
    // ============
    // Capabilities
    // ============
    maxInstances: Number(process.env.MAX_INSTANCES) || 5,
    capabilities: [{
        browserName: process.env.BROWSER || 'chrome',
        acceptInsecureCerts: true,
        'goog:chromeOptions': {
            args: process.env.HEADLESS === 'true' 
                ? [
                    '--headless',
                    '--disable-gpu',
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--window-size=1920,1080'
                ]
                : [
                    '--disable-gpu',
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--start-maximized'
                ]
        }
    }],
    
    //
    // ===================
    // Test Configurations
    // ===================
    logLevel: process.env.LOG_LEVEL || 'info', // trace | debug | info | warn | error | silent
    bail: 0,
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    //
    // ========
    // Services
    // ========
    services: ['chromedriver'],
    
    //
    // ========================
    // Framework: Mocha
    // ========================
    framework: 'mocha',
    
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
        require: ['../test/hooks/api.hooks.js']
    },
    
    //
    // =========
    // Reporters
    // =========
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false,
        }],
        ['json', {
            outputDir: '.wdio-results',
            outputFileFormat: function(options) {
                return `results-${options.cid}.json`;
            }
        }]
    ],
    
    //
    // =====
    // Hooks
    // =====
    
    /**
     * Gets executed once before all workers get launched.
     * @param {Object} config wdio configuration object
     * @param {Array.<Object>} capabilities list of capabilities details
     */
    onPrepare: function (config, capabilities) {
        console.log('');
        console.log('═══════════════════════════════════════════════════════════');
        console.log('🚀 WebdriverIO-Mocha Professional Framework');
        console.log('═══════════════════════════════════════════════════════════');
        console.log(`📅 Date: ${new Date().toLocaleString()}`);
        console.log(`🌐 Base URL: ${config.baseUrl}`);
        console.log(`🔧 Framework: ${config.framework}`);
        console.log(`🏃 Max Instances: ${config.maxInstances}`);
        console.log(`💻 Browser: ${capabilities[0].browserName}`);
        console.log(`🎯 Headless: ${process.env.HEADLESS === 'true' ? 'Yes' : 'No'}`);
        console.log('═══════════════════════════════════════════════════════════');
        console.log('');
    },

    /**
     * Gets executed before test execution begins.
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {Array.<String>} specs List of spec file paths
     * @param {Object} browser instance of created browser/device session
     */
    before: async function (capabilities, specs) {
        // Set global timeout
        await browser.setTimeout({ implicit: 10000 });
        
        // Maximize window if not headless
        if (process.env.HEADLESS !== 'true') {
            await browser.maximizeWindow();
        }
        
        // Create screenshots directory
        const fs = require('fs-extra');
        const path = require('path');
        const screenshotsDir = path.join(process.cwd(), 'screenshots');
        if (!fs.existsSync(screenshotsDir)) {
            fs.mkdirSync(screenshotsDir, { recursive: true });
        }
    },

    /**
     * Runs after a Mocha test fails
     * @param {Object} test test details
     * @param {Error} err error object
     */
    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            // Take screenshot on failure
            const timestamp = new Date().getTime();
            const filepath = `./screenshots/FAILED_${test.title.replace(/\s+/g, '_')}_${timestamp}.png`;
            await browser.saveScreenshot(filepath);
            console.log(`📸 Screenshot saved: ${filepath}`);
        }
    },

    /**
     * Gets executed after all workers got shut down and the process is about to exit.
     * @param {Object} exitCode 0 - success, 1 - fail
     * @param {Object} config wdio configuration object
     * @param {Array.<Object>} capabilities list of capabilities details
     * @param {<Object>} results object containing test results
     */
    onComplete: function(exitCode, config, capabilities, results) {
        console.log('');
        console.log('═══════════════════════════════════════════════════════════');
        console.log('🏁 Test Execution Completed');
        console.log('═══════════════════════════════════════════════════════════');
        console.log(`📊 Exit Code: ${exitCode}`);
        console.log(`⏱️  Total Duration: ${Math.floor(results.duration / 1000)}s`);
        console.log('═══════════════════════════════════════════════════════════');
        console.log('');
    }
};
