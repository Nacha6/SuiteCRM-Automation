
pipeline {
    agent any

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Playwright BDD Tests') {
            steps {
                bat 'npm run test:ci'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts:
                'playwright-report/**, test-results/**',
                allowEmptyArchive: true
        }
    }
}
