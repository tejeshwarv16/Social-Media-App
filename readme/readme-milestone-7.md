### ✅ Milestone 7: Social Engagement Layer (Completed)

* [x] **Task 7.1: Relational Schema Expansion:**
    * Generated `Like` (Many-to-Many) and `Comment` (One-to-Many) models.
    * Configured database migrations and established model associations (`has_many :likes`, `has_many :comments`).
* [x] **Task 7.2: Interaction Logic:**
    * Implemented a `toggle_like` member route to handle atomicity in liking/unliking.
    * Built a nested `comments#create` endpoint for real-time engagement.
* [x] **Task 7.3: Interactive UI/UX:**
    * Designed a dual-pane Modal: Media preview on the left, social interaction sidebar on the right.
    * Implemented real-time state updates for the heart toggle and comment list.
