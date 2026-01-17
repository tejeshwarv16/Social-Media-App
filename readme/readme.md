# 🚀 AWS-Native Social Media Platform

A full-stack social media application built to demonstrate enterprise-grade cloud architecture. This project features a **Ruby on Rails** backend and **React** frontend, orchestrated via **Nginx** and deployed on **AWS** using **Terraform**.

## 🎯 Project Focus
The primary goal is to build a scalable "Paywalled Content" platform (similar to Patreon/OnlyFans) while mastering "Heavy Industry" DevOps practices.

**Key Features:**
* **Hybrid Architecture:** Rails API + React SPA connected via Reverse Proxy.
* **AWS-Native Auth:** Authentication handled by AWS Cognito (JWT), not local sessions.
* **Cloud Storage:** Media assets stored securely in AWS S3.
* **Infrastructure as Code:** Entire cloud environment provisioned via Terraform.
* **Payment Gateways:** Stripe integration for premium content access.

---

## 🏗️ Tech Stack

### **Application Layer**
* **Backend:** Ruby on Rails 7 (API Mode)
* **Frontend:** React 18 (Vite + TypeScript)
* **Database:** PostgreSQL 15
* **Proxy/Routing:** Nginx

### **Infrastructure Layer**
* **Cloud Provider:** AWS (ap-south-1)
* **IaC:** Terraform
* **Auth:** AWS Cognito User Pools
* **Storage:** AWS S3 (Active Storage)
* **Network:** Custom VPC with Public/Private Subnets

---

## 📅 Progress Log

### ✅ Phase 1: Infrastructure & Foundation (Completed)
* [x] **Local Development Environment:**
    * Configured Rails API and React Client.
    * Implemented Nginx as a Reverse Proxy to unify ports (Port 80 -> 3000/5173).
    * configured PostgreSQL permissions for local development.
* [x] **Cloud Infrastructure (Terraform):**
    * **VPC:** Created custom VPC `10.0.0.0/16` with Internet Gateway.
    * **Network:** Provisioned Public Subnets for future Load Balancer.
    * **Storage:** Deployed S3 Bucket `social-platform-media-tejes-2026`.
    * **Auth:** Deployed Cognito User Pool `social-platform-users`.
* [x] **Version Control:**
    * Git repository initialized with master `.gitignore`.

---

## 🛠️ Setup Instructions (Local)

1.  **Start Database:**
    ```bash
    sudo service postgresql start
    ```

2.  **Start Nginx Proxy:**
    ```bash
    sudo service nginx restart
    ```

3.  **Run Backend:**
    ```bash
    cd backend && rails s
    ```

4.  **Run Frontend:**
    ```bash
    cd frontend && npm run dev
    ```

5.  **Access App:**
    * Frontend: `http://localhost`
    * API: `http://localhost/api`
