/**
 * Jenkinsfile for WebdriverIO-Mocha Test Framework
 * Professional CI/CD Pipeline Configuration
 */

pipeline {
    agent any

    options {
        buildDiscarder(logRotator(numToKeepStr: '30'))
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
        disableConcurrentBuilds()
        ansiColor('xterm')
    }

    parameters {
        choice(
            name: 'BROWSER',
            choices: ['chrome', 'firefox', 'edge'],
            description: 'Browser to run tests'
        )
        choice(
            name: 'ENVIRONMENT',
            choices: ['qa', 'staging', 'prod'],
            description: 'Test environment'
        )
        choice(
            name: 'MAX_INSTANCES',
            choices: ['1', '3', '5', '10'],
            description: 'Number of parallel instances'
        )
        booleanParam(
            name: 'HEADLESS',
            defaultValue: true,
            description: 'Run tests in headless mode'
        )
    }

    environment {
        // Node.js PATH configuration - CRITICAL FIX
        PATH = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:${env.PATH}"
        npm_config_cache = "${WORKSPACE}/.npm"  // Use workspace for npm cache
        NODE_ENV = "${params.ENVIRONMENT}"
        CI = 'true'
        
        // API Configuration
        API_BASE_URL = 'https://unsobering-maribeth-hokey.ngrok-free.dev'
        API_TOKEN = 'D_YIqZ4D0tYVgFTWKEaRVImEpiq3vzZkOB40lKDDSRk'
        ORG_ID = '374060a8-925c-49aa-8495-8a823949f3e0'
        CREATED_BY = 'c9279b2d-701c-48eb-9122-fbeae465771c'
        
        // Test Configuration
        BASE_URL = 'https://www.saucedemo.com'
        TEST_ENV = "${params.ENVIRONMENT}"
        BROWSER = "${params.BROWSER}"
        MAX_INSTANCES = "${params.MAX_INSTANCES}"
        HEADLESS = "${params.HEADLESS}"
        
        // Node Configuration
        NODE_OPTIONS = '--max-old-space-size=4096'
        
        // Paths
        WORKSPACE_PATH = "${WORKSPACE}"
        RESULTS_PATH = "${WORKSPACE}/.wdio-results"
        ALLURE_PATH = "${WORKSPACE}/allure-results"
        SCREENSHOTS_PATH = "${WORKSPACE}/screenshots"
    }

    stages {
        stage('🔧 Setup') {
            steps {
                script {
                    echo '═══════════════════════════════════════════════════════════'
                    echo '🚀 WebdriverIO-Mocha Professional Framework'
                    echo '═══════════════════════════════════════════════════════════'
                    echo "📦 Build Number: ${BUILD_NUMBER}"
                    echo "🔗 Build URL: ${BUILD_URL}"
                    echo "👤 Started By: ${currentBuild.getBuildCauses()[0].shortDescription}"
                    echo "🌿 Branch: ${env.GIT_BRANCH ?: 'main'}"
                    echo "💻 Browser: ${params.BROWSER}"
                    echo "🌍 Environment: ${params.ENVIRONMENT}"
                    echo "🏃 Max Instances: ${params.MAX_INSTANCES}"
                    echo "🎯 Headless: ${params.HEADLESS}"
                    echo '═══════════════════════════════════════════════════════════'
                }
            }
        }

        stage('📥 Checkout') {
            steps {
                echo '📥 Checking out code from repository...'
                checkout scm
                sh 'git log -1 --pretty=format:"%h - %an: %s"'
            }
        }

        stage('🔍 Environment Check') {
            steps {
                echo '🔍 Checking environment...'
                sh '''
                    echo "Node version: $(node --version)"
                    echo "NPM version: $(npm --version)"
                    echo "Working directory: $(pwd)"
                    echo "Available disk space:"
                    df -h
                '''
            }
        }

        stage('📦 Install Dependencies') {
            steps {
                echo '📦 Installing npm dependencies...'
                sh '''
                    npm install
                    echo "✅ Dependencies installed successfully"
                '''
            }
        }

        stage('🧹 Clean Previous Results') {
            steps {
                echo '🧹 Cleaning previous test results...'
                sh '''
                    rm -rf allure-results allure-report .wdio-results screenshots
                    mkdir -p allure-results .wdio-results screenshots
                    echo "✅ Previous results cleaned"
                '''
            }
        }

        stage('🧪 Run Tests') {
            steps {
                script {
                    echo '🧪 Executing WebdriverIO-Mocha tests...'
                    
                    try {
                        sh """
                            export JENKINS_URL="${JENKINS_URL}"
                            export BUILD_NUMBER="${BUILD_NUMBER}"
                            export BUILD_URL="${BUILD_URL}"
                            export JOB_NAME="${JOB_NAME}"
                            export GIT_BRANCH="${env.GIT_BRANCH ?: 'main'}"
                            export GIT_COMMIT="${env.GIT_COMMIT ?: ''}"
                            
                            npm test
                        """
                        echo '✅ Tests executed successfully'
                    } catch (Exception e) {
                        echo "⚠️  Tests failed with errors: ${e.message}"
                        currentBuild.result = 'UNSTABLE'
                    }
                }
            }
        }

        stage('📊 Generate Reports') {
            steps {
                echo '📊 Generating test reports...'
                script {
                    try {
                        sh 'npx allure generate allure-results --clean || echo "Allure report generation completed"'
                        echo '✅ Reports generated successfully'
                    } catch (Exception e) {
                        echo "⚠️  Allure report generation failed: ${e.message}"
                    }
                }
            }
        }

        stage('📈 Publish Results') {
            steps {
                echo '📈 Publishing test results...'
                script {
                    // Archive test artifacts
                    archiveArtifacts artifacts: '''
                        .wdio-results/**/*,
                        allure-results/**/*,
                        screenshots/**/*.png
                    ''', allowEmptyArchive: true
                    
                    echo '✅ Results published successfully'
                }
            }
        }
    }

    post {
        always {
            script {
                echo '🧹 Post-build cleanup...'
                echo 'Workspace cleanup skipped to preserve artifacts'
            }
        }

        success {
            script {
                echo '═══════════════════════════════════════════════════════════'
                echo '✅ BUILD SUCCESSFUL'
                echo '═══════════════════════════════════════════════════════════'
                echo "📊 Build Number: ${BUILD_NUMBER}"
                echo "⏱️  Duration: ${currentBuild.durationString}"
                echo '═══════════════════════════════════════════════════════════'
            }
        }

        failure {
            script {
                echo '═══════════════════════════════════════════════════════════'
                echo '❌ BUILD FAILED'
                echo '═══════════════════════════════════════════════════════════'
                echo "📊 Build Number: ${BUILD_NUMBER}"
                echo "⏱️  Duration: ${currentBuild.durationString}"
                echo '═══════════════════════════════════════════════════════════'
            }
        }

        unstable {
            script {
                echo '═══════════════════════════════════════════════════════════'
                echo '⚠️  BUILD UNSTABLE - Some Tests Failed'
                echo '═══════════════════════════════════════════════════════════'
                echo "📊 Build Number: ${BUILD_NUMBER}"
                echo "⏱️  Duration: ${currentBuild.durationString}"
                echo '═══════════════════════════════════════════════════════════'
            }
        }
    }
}