/**
 * Mocha Hooks for API Integration
 * Handles API calls at test lifecycle points
 */

const apiHelper = require('../../helpers/APIHelper');

/**
 * Root-level hooks (runs once for entire test suite)
 */
exports.mochaHooks = {
    /**
     * Before all tests in the suite
     * API-1: Create Pipeline Run
     */
    beforeAll: async function() {
        console.log('\n🚀 Starting WebdriverIO-Mocha Test Suite');
        console.log('═══════════════════════════════════════════════════════════');
        await apiHelper.beforeAllTests('webdriverio-mocha');
    },

    /**
     * Before each test
     * Mark test start time for duration tracking
     */
    beforeEach: async function() {
        apiHelper.markTestStart();
        
        // Get test title from Mocha context
        const testTitle = this.currentTest?.title || 'Unknown Test';
        const testFile = this.currentTest?.file || 'Unknown File';
        
        console.log(`\n▶️  Starting Test: ${testTitle}`);
        console.log(`📄 File: ${testFile}`);
    },

    /**
     * After each test
     * API-3: Create Test Case
     */
    afterEach: async function() {
        const test = this.currentTest;
        
        if (!test) {
            console.log('⚠️  No test context available');
            return;
        }

        const testTitle = test.title || 'Unknown Test';
        const testStatus = test.state || 'unknown'; // 'passed', 'failed', 'pending'
        const errorMessage = test.err?.message || null;
        const duration = test.duration || 0;

        // Status emoji
        const statusEmoji = {
            'passed': '✅',
            'failed': '❌',
            'pending': '⏭️',
            'skipped': '⏭️'
        };
        
        console.log(`${statusEmoji[testStatus] || '❓'} Test ${testStatus?.toUpperCase()}: ${testTitle} (${duration}ms)`);
        
        if (errorMessage) {
            console.log(`   Error: ${errorMessage.substring(0, 100)}...`);
        }

        // Send API call
        await apiHelper.afterEachTest(testTitle, testStatus, errorMessage);
    },

    /**
     * After all tests in the suite
     * API-4: Update Pipeline Run with final results
     */
    afterAll: async function() {
        console.log('\n═══════════════════════════════════════════════════════════');
        console.log('🏁 WebdriverIO-Mocha Test Suite Completed');
        console.log('═══════════════════════════════════════════════════════════');
        await apiHelper.afterAllTests();
    }
};
