# 🚀 AWS-Native Social Media Platform

A full-stack social media application built to demonstrate enterprise-grade cloud architecture. This project features a **Ruby on Rails** backend and **React** frontend, orchestrated via **Nginx** and deployed on **AWS**.

## 🎯 Project Overview
The primary goal is to build a scalable platform while mastering "Heavy Industry" DevOps practices, specifically focusing on AWS-native services rather than local alternatives.

### **Key Architectural Pillars**
* **AWS-Native Auth:** Authentication handled by AWS Cognito User Pools using JWT verification.
* **Cloud Media Engine:** Media assets stored securely in AWS S3 via Rails Active Storage.
* **Hybrid Networking:** Rails API and React SPA unified under an Nginx Reverse Proxy to eliminate CORS issues and simplify routing.
* **Social Graph:** A relational database model supporting global discovery, many-to-many likes, and nested comments.

---

## 🏗️ Tech Stack

### **Application Layer**
* **Backend:** Ruby on Rails 7 (API Mode).
* **Frontend:** React 18 (Vite + TypeScript).
* **Database:** PostgreSQL 15.
* **Proxy/Routing:** Nginx.

### **Infrastructure Layer**
* **Cloud Provider:** AWS (ap-south-1).
* **Auth:** AWS Cognito.
* **Storage:** AWS S3.
* **IaC:** Terraform.

---

## 📅 Progress Log & Milestones

### ✅ Milestone 1: Infrastructure & Foundation
* Provisioned custom VPC, S3 Bucket `social-platform-media-tejes-2026`, and Cognito User Pools via Terraform.
* Configured local PostgreSQL permissions and environment.

### ✅ Milestone 2 & 3: Identity & Auth
* **User Mirroring:** Established a link between AWS Cognito identities and local PostgreSQL `User` records.
* **JWT Security:** Implemented a service to fetch AWS JWKS and verify signatures on every request.
* **Amplify Integration:** Built the frontend auth wrapper using the AWS Amplify `<Authenticator>` component.

### ✅ Milestone 4 & 5: Networking & Media
* **The Bridge:** Configured Nginx to route `/*` to React and `/api/*` to Rails.
* **Active Storage:** Configured Rails to process and upload image files directly to S3.
* **Multipart Handling:** Resolved JSON serialization issues to allow binary file uploads from React.

### ✅ Milestone 6 & 7: Social Engagement
* **Global Feed:** Opened the API to serve a community-wide feed instead of user-specific silos.
* **Interactive Layer:** Implemented many-to-many "Likes" and one-to-many "Comments" with real-time UI updates.
* **Social UX:** Designed a dual-pane interaction modal with a media preview and engagement sidebar.



---

## 🛠️ Local Setup Instructions

1. **Start Services:**
   ```
   sudo service postgresql start
   sudo service nginx restart
   ```
2. **Backend Setup:**
   ```cd backend
   bundle install
   rails db:migrate
   rails s -b 0.0.0.0
   ```

3. **Frontend Setup:**
   ```cd frontend
   npm install
   npm run dev
   ```

4. **Access Points:**
- Application UI: http://localhost
- API Root: http://localhost/api

**Security Model**
- **Ownership Enforcement:** Update and Delete operations are strictly scoped to the @current_user in the Rails controller to prevent unauthorized data modification.

- **Cloud Permissions:** S3 access is managed through a combination of IAM policies, Public Access Block settings, and CORS configurations to ensure images render correctly in the browser.
