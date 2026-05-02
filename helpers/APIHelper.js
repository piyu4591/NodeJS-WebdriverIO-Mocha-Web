/**
 * API Helper for WebdriverIO-Mocha Framework
 * Professional API integration with Jenkins for test execution tracking
 * @framework WebdriverIO + Mocha
 * @version 1.0.0
 */

const axios = require('axios');
const fs = require('fs-extra');
const path = require('path');
const winston = require('winston');

class APIHelper {
    constructor() {
        // Environment detection
        this.isJenkins = process.env.JENKINS_URL !== undefined || 
                        process.env.BUILD_NUMBER !== undefined;
        
        // API Configuration
        this.apiBaseURL = process.env.API_BASE_URL || 'https://unsobering-maribeth-hokey.ngrok-free.dev';
        this.apiToken = process.env.API_TOKEN || 'D_YIqZ4D0tYVgFTWKEaRVImEpiq3vzZkOB40lKDDSRk';
        this.orgId = process.env.ORG_ID || '374060a8-925c-49aa-8495-8a823949f3e0';
        this.createdBy = process.env.CREATED_BY || 'c9279b2d-701c-48eb-9122-fbeae465771c';
        
        // API Headers
        this.headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiToken}`
        };
        
        // Configuration
        this.timeout = 10000;
        this.pipelineRunId = null;
        this.startTime = null;
        this.testStartTime = null;
        
        // Test case tracking
        this.testCasesFile = path.join(process.cwd(), '.wdio-results', '.test-cases.json');
        this.resultsDir = path.join(process.cwd(), '.wdio-results');
        
        // Logger setup
        this.logger = winston.createLogger({
            level: 'info',
            format: winston.format.combine(
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.printf(({ timestamp, level, message }) => {
                    return `${timestamp} [${level.toUpperCase()}] ${message}`;
                })
            ),
            transports: [
                new winston.transports.Console({
                    format: winston.format.combine(
                        winston.format.colorize(),
                        winston.format.printf(({ timestamp, level, message }) => {
                            return `${timestamp} ${level}: ${message}`;
                        })
                    )
                })
            ]
        });

        // Ensure results directory exists
        this.initializeResultsDirectory();
    }

    // ==================== INITIALIZATION ====================

    /**
     * Initialize results directory
     */
    initializeResultsDirectory() {
        try {
            if (!fs.existsSync(this.resultsDir)) {
                fs.mkdirSync(this.resultsDir, { recursive: true });
                this.log('📁 Created results directory');
            }
        } catch (error) {
            this.logger.error(`❌ Could not create results directory: ${error.message}`);
        }
    }

    // ==================== UTILITY METHODS ====================

    /**
     * Get current timestamp in ISO format
     * @returns {string} ISO timestamp
     */
    getCurrentTimestamp() {
        return new Date().toISOString();
    }

    /**
     * Log message with winston
     * @param {string} message - Message to log
     */
    log(message) {
        this.logger.info(message);
    }

    /**
     * Log error with winston
     * @param {string} message - Error message
     */
    logError(message) {
        this.logger.error(message);
    }

    /**
     * Get Jenkins metadata from environment variables
     * @returns {object} Jenkins metadata
     */
    getJenkinsMetadata() {
        return {
            buildNumber: process.env.BUILD_NUMBER || '',
            buildUrl: process.env.BUILD_URL || '',
            jobName: process.env.JOB_NAME || 'wdio-mocha-framework',
            gitBranch: process.env.GIT_BRANCH || process.env.BRANCH_NAME || 'main',
            gitCommit: process.env.GIT_COMMIT || '',
            triggeredBy: process.env.BUILD_USER || process.env.BUILD_USER_ID || 'jenkins',
            workspace: process.env.WORKSPACE || ''
        };
    }

    /**
     * Get browser information
     * @returns {object} Browser details
     */
    getBrowserInfo() {
        // Browser object not available in onPrepare hook, use environment variables
        if (typeof browser === 'undefined' || !browser.capabilities) {
            return {
                browserName: process.env.BROWSER || 'chrome',
                browserVersion: 'latest',
                platformName: process.platform
            };
        }
        
        // Browser available (in hooks), use actual capabilities
        const capabilities = browser.capabilities || {};
        return {
            browserName: capabilities.browserName || 'chrome',
            browserVersion: capabilities.browserVersion || 'latest',
            platformName: capabilities.platformName || process.platform
        };
    }

    /**
     * Get Pipeline Run ID (from instance or environment)
     * This allows worker processes to access the ID
     * @returns {string|null} Pipeline Run ID
     */
    getPipelineRunId() {
        if (!this.pipelineRunId) {
            this.pipelineRunId = process.env.PIPELINE_RUN_ID || null;
        }
        return this.pipelineRunId;
    }

    /**
     * Clear test cases file
     */
    clearTestCasesFile() {
        try {
            fs.ensureDirSync(path.dirname(this.testCasesFile));
            fs.writeJsonSync(this.testCasesFile, [], { spaces: 2 });
            this.log('🗑️  Test cases file cleared');
        } catch (error) {
            this.logError(`⚠️  Could not clear test cases file: ${error.message}`);
        }
    }

    /**
     * Save test case to file
     * @param {string} testId - Test case ID
     * @param {string} name - Test case name
     * @param {string} status - Test status
     * @param {number} duration - Test duration in seconds
     */
    saveTestCaseToFile(testId, name, status, duration) {
        try {
            let testCases = [];
            if (fs.existsSync(this.testCasesFile)) {
                testCases = fs.readJsonSync(this.testCasesFile);
            }

            testCases.push({
                test_id: testId,
                name: name,
                status: status,
                duration: duration,
                timestamp: this.getCurrentTimestamp()
            });

            fs.writeJsonSync(this.testCasesFile, testCases, { spaces: 2 });
            this.log(`💾 Test case saved: ${name}`);
        } catch (error) {
            this.logError(`⚠️  Could not save test case: ${error.message}`);
        }
    }

    /**
     * Read test cases from file
     * @returns {Array} Test cases array
     */
    readTestCasesFromFile() {
        try {
            if (!fs.existsSync(this.testCasesFile)) {
                this.log('⚠️  Test cases file not found');
                return [];
            }

            const testCases = fs.readJsonSync(this.testCasesFile);
            this.log(`📖 Read ${testCases.length} test cases from file`);
            return testCases;
        } catch (error) {
            this.logError(`⚠️  Could not read test cases file: ${error.message}`);
            return [];
        }
    }

    /**
     * Print separator line
     */
    printSeparator() {
        this.log('═══════════════════════════════════════════════════════════');
    }

    /**
     * Print sub-separator line
     */
    printSubSeparator() {
        this.log('───────────────────────────────────────────────────────────');
    }

    // ==================== API METHODS ====================

    /**
     * API-1: Create Pipeline Run (Before All Tests)
     * Called from Mocha beforeAll hook
     * @param {string} frameworkName - Framework name
     * @returns {Promise<object|null>} API response data
     */
    async beforeAllTests(frameworkName = 'webdriverio-mocha') {
        if (!this.isJenkins) {
            this.log('⚠️  Local run detected - Skipping API calls');
            this.log('💡 Set JENKINS_URL or BUILD_NUMBER environment variable to enable API tracking');
            return null;
        }

        this.startTime = new Date();
        this.clearTestCasesFile();

        this.log('');
        this.printSeparator();
        this.log('📡 API-1: Creating Pipeline Run with Jenkins Metadata');
        this.printSeparator();
        this.log(`⏰ Start Time: ${this.getCurrentTimestamp()}`);

        try {
            const jenkinsMetadata = this.getJenkinsMetadata();
            const browserInfo = this.getBrowserInfo();
            const buildNumber = parseInt(jenkinsMetadata.buildNumber) || 0;

            const payload = {
                name: jenkinsMetadata.jobName,
                repo_name: 'wdio-mocha-automation',
                environment: process.env.TEST_ENV || 'qa',
                org: this.orgId,
                created_by: this.createdBy,
                build_number: buildNumber,
                status: 'running',
                branch: jenkinsMetadata.gitBranch,
                triggered_by: jenkinsMetadata.triggeredBy,
                start_time: this.getCurrentTimestamp(),
                total_tests: 0,
                passed: 0,
                failed: 0,
                aborted: 0,
                framework: frameworkName,
                browser: browserInfo.browserName
            };

            this.log(`📤 API Endpoint: ${this.apiBaseURL}/api/pipeline-runs/`);
            this.log(`📦 Payload:\n${JSON.stringify(payload, null, 2)}`);

            const response = await axios.post(
                `${this.apiBaseURL}/api/pipeline-runs/`,
                payload,
                {
                    headers: this.headers,
                    timeout: this.timeout
                }
            );

            if (response.status >= 200 && response.status < 300) {
                const data = response.data;
                this.pipelineRunId = data.pipeline_run?.run_id || data.id;
                
                // Store in environment variable for worker processes
                process.env.PIPELINE_RUN_ID = this.pipelineRunId;

                this.log('');
                this.log('✅ API-1 SUCCESS: Pipeline Run Created');
                this.log(`🆔 Pipeline Run ID: ${this.pipelineRunId}`);
                this.log(`🏗️  Build Number: ${buildNumber}`);
                this.log(`🌿 Branch: ${jenkinsMetadata.gitBranch}`);
                this.log(`🌐 Browser: ${browserInfo.browserName}`);
                this.log(`👤 Triggered By: ${jenkinsMetadata.triggeredBy}`);
                this.printSeparator();
                this.log('');

                return data;
            } else {
                this.logError('❌ API-1 ERROR: Unexpected Response');
                this.logError(`   Status Code: ${response.status}`);
                this.logError(`   Response: ${JSON.stringify(response.data)}`);
                return null;
            }
        } catch (error) {
            this.logError(`❌ API-1 ERROR: ${error.message}`);
            if (error.response) {
                this.logError(`   Status Code: ${error.response.status}`);
                this.logError(`   Response: ${JSON.stringify(error.response.data)}`);
            }
            return null;
        }
    }

    /**
     * Mark the start time of a test
     */
    markTestStart() {
        this.testStartTime = new Date();
    }

    /**
     * API-3: Create Test Case (After Each Test)
     * Called from Mocha afterEach hook
     * @param {string} testTitle - Test title
     * @param {string} testStatus - Test status (passed/failed/skipped)
     * @param {string|null} errorMessage - Error message if test failed
     * @returns {Promise<object|null>} API response data
     */
    async afterEachTest(testTitle, testStatus, errorMessage = null) {
        if (!this.isJenkins) {
            return null;
        }

        // Get Pipeline Run ID from instance or environment
        const pipelineRunId = this.getPipelineRunId();
        
        if (!pipelineRunId) {
            this.logError('❌ API-3 Skipped: No Pipeline Run ID available');
            return null;
        }

        // Calculate duration
        const endTime = new Date();
        const durationMs = this.testStartTime 
            ? (endTime - this.testStartTime) 
            : 0;
        const durationSeconds = durationMs / 1000.0;

        // Map Mocha status to API status
        const statusMap = {
            'passed': 'passed',
            'failed': 'failed',
            'pending': 'skipped',
            'skipped': 'skipped'
        };
        const apiStatus = statusMap[testStatus] || 'failed';

        const statusEmoji = {
            'passed': '✅',
            'failed': '❌',
            'skipped': '⏭️'
        };

        this.log('');
        this.printSubSeparator();
        this.log(`📡 API-3: Creating Test Case - ${statusEmoji[apiStatus]} ${testTitle}`);
        this.log(`⏱️  Duration: ${durationSeconds.toFixed(2)}s | Status: ${apiStatus.toUpperCase()}`);

        try {
            const payload = {
                name: testTitle,
                status: apiStatus,
                run: pipelineRunId,
                duration: parseFloat(durationSeconds.toFixed(2)),
                created_at: this.getCurrentTimestamp(),
                start_time: this.testStartTime ? this.testStartTime.toISOString() : this.getCurrentTimestamp()
            };

            // Add error message if present
            if (errorMessage && apiStatus === 'failed') {
                payload.error_message = errorMessage.substring(0, 500); // Limit error message length
            }

            const response = await axios.post(
                `${this.apiBaseURL}/api/test-cases/`,
                payload,
                {
                    headers: this.headers,
                    timeout: this.timeout
                }
            );

            if (response.status >= 200 && response.status < 300) {
                const data = response.data;
                const testCaseId = data.test_id || 'N/A';

                this.log(`✅ API-3 SUCCESS: Test Case Created`);
                this.log(`🆔 Test Case ID: ${testCaseId}`);

                // Save to file for final count
                this.saveTestCaseToFile(testCaseId, testTitle, apiStatus, durationSeconds);

                return data;
            } else {
                this.logError(`❌ API-3 ERROR: ${response.status}`);
                this.logError(`   Response: ${JSON.stringify(response.data)}`);
                return null;
            }
        } catch (error) {
            this.logError(`❌ API-3 ERROR: ${error.message}`);
            if (error.response) {
                this.logError(`   Status: ${error.response.status}`);
                this.logError(`   Response: ${JSON.stringify(error.response.data)}`);
            }
            return null;
        }
    }

    /**
     * API-4: Update Pipeline Run (After All Tests)
     * Called from Mocha afterAll hook
     * @returns {Promise<object|null>} API response data
     */
    async afterAllTests() {
        if (!this.isJenkins) {
            this.log('⚠️  Local run - Skipping API calls');
            return null;
        }

        // Get Pipeline Run ID from instance or environment
        const pipelineRunId = this.getPipelineRunId();
        
        if (!pipelineRunId) {
            this.logError('❌ API-4 Skipped: No Pipeline Run ID available');
            return null;
        }

        this.log('');
        this.printSeparator();
        this.log('📡 API-4: Updating Pipeline Run with Final Results');
        this.printSeparator();

        try {
            // Read test cases from file for accurate counts
            const testCases = this.readTestCasesFromFile();

            let finalTotal, finalPassed, finalFailed, finalSkipped;

            if (testCases.length > 0) {
                finalTotal = testCases.length;
                finalPassed = testCases.filter(tc => tc.status === 'passed').length;
                finalFailed = testCases.filter(tc => tc.status === 'failed').length;
                finalSkipped = testCases.filter(tc => tc.status === 'skipped').length;
            } else {
                finalTotal = 0;
                finalPassed = 0;
                finalFailed = 0;
                finalSkipped = 0;
            }

            const finalStatus = finalFailed === 0 ? 'passed' : 'failed';
            const endTime = new Date();
            const durationSeconds = this.startTime 
                ? Math.floor((endTime - this.startTime) / 1000) 
                : 0;

            const payload = {
                status: finalStatus,
                end_time: this.getCurrentTimestamp(),
                duration: durationSeconds,
                total_tests: finalTotal,
                passed: finalPassed,
                failed: finalFailed,
                aborted: finalSkipped
            };

            this.log(`📤 API Endpoint: ${this.apiBaseURL}/api/pipeline-runs/${pipelineRunId}/`);
            this.log(`📦 Payload:\n${JSON.stringify(payload, null, 2)}`);

            const response = await axios.patch(
                `${this.apiBaseURL}/api/pipeline-runs/${pipelineRunId}/`,
                payload,
                {
                    headers: this.headers,
                    timeout: this.timeout
                }
            );

            if (response.status >= 200 && response.status < 300) {
                this.log('');
                this.log('✅ API-4 SUCCESS: Pipeline Run Updated');
                this.printSubSeparator();
                this.log(`📊 Final Status: ${finalStatus.toUpperCase()}`);
                this.log(`⏱️  Total Duration: ${durationSeconds}s`);
                this.log(`📈 Test Summary:`);
                this.log(`   Total Tests: ${finalTotal}`);
                this.log(`   ✅ Passed: ${finalPassed}`);
                this.log(`   ❌ Failed: ${finalFailed}`);
                this.log(`   ⏭️  Skipped: ${finalSkipped}`);
                this.printSeparator();
                this.log('');

                return response.data;
            } else {
                this.logError(`❌ API-4 ERROR: ${response.status}`);
                this.logError(`   Response: ${JSON.stringify(response.data)}`);
                return null;
            }
        } catch (error) {
            this.logError(`❌ API-4 ERROR: ${error.message}`);
            if (error.response) {
                this.logError(`   Status: ${error.response.status}`);
                this.logError(`   Response: ${JSON.stringify(error.response.data)}`);
            }
            return null;
        }
    }
}

module.exports = new APIHelper();
