## 📅 Progress Log

### ✅ Milestone 1: Infrastructure & Foundation (Completed)
* [x] **Local Development:** Rails API, React, Nginx Proxy, PostgreSQL configured.
* [x] **Cloud Infrastructure:** VPC, S3 Bucket, and Cognito User Pool provisioned via Terraform.

### ✅ Milestone 2: Backend Core & Auth Integration (Completed)
* [x] **Task 2.1: AWS Integration:**
    * Installed `aws-sdk-cognitoidentityprovider` and `jwt` gems.
    * Configured environment variables for AWS Region, User Pool ID, and Client ID.
* [x] **Task 2.2: The User Mirror:**
    * Created `User` model with `cognito_id`, `email`, and `username` indexes.
    * Established the link between AWS Identity and Local Database.
* [x] **Task 2.3: Security Service:**
    * Implemented `JsonWebToken` service to fetch JWKS (Public Keys) from AWS and verify signatures.
* [x] **Task 2.4: Auth Middleware:**
    * Built `Secured` concern to protect API endpoints.
    * Implemented automatic user lookup and error handling (401 Unauthorized).

---
