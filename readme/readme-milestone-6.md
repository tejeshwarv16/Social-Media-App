### ✅ Milestone 6: Global Community Feed (Completed)

* [x] **Task 6.1: Public API Architecture:**
    * Refactored `PostsController#index` to fetch all records instead of user-specific scopes.
    * Implemented `.includes(:user)` to prevent N+1 query overhead when displaying author names.
* [x] **Task 6.2: Identity Synchronization:**
    * Passed local PostgreSQL User IDs to the frontend via `/api/users/me`.
    * Implemented ownership logic in React to show "Edit/Delete" only to post creators.
* [x] **Task 6.3: Multi-User Visibility:**
    * Verified that different Cognito identities can view the same global feed.
