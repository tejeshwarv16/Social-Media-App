### ✅ Milestone 4: The Bridge & Nginx Proxy (Completed)
* [x] **Task 4.1 & 4.2: API Client:**
    * Configured Axios to route requests through `/api` (Nginx) instead of direct ports.
    * Implemented automatic AWS Token injection.
* [x] **Task 4.3: Nginx Reverse Proxy:**
    * Installed and configured Nginx to unify Frontend (Port 5173) and Backend (Port 3000) under Port 80.
    * Configured proxy rules: `/*` -> React, `/api/*` -> Rails.
* [x] **Task 4.4: Integration Test:**
    * Verified end-to-end data flow: React -> Nginx -> Rails -> Postgres -> Nginx -> React.
