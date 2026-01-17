### ✅ Milestone 5: Core Features & Media Logic (Completed)

* [x] **Task 5.1: Active Storage & S3:**
    * Configured Rails `storage.yml` to use AWS S3.
    * Attached images to the `Post` model (`has_one_attached :image`).
* [x] **Task 5.2: The Feed API:**
    * Built `PostsController#index` to serve posts as JSON.
    * **Optimization:** Solved N+1 query performance issues using `.with_attached_image`.
    * **Fix:** Resolved `s3_redirect_url` errors by correctly including `Rails.application.routes.url_helpers`.
* [x] **Task 5.3: Frontend Integration:**
    * Built `CreatePostForm` to handle `multipart/form-data` uploads.
    * Implemented `EditPostForm` with smart preview logic (shows existing S3 URL, updates preview on file selection).
* [x] **Task 5.4: End-to-End Flow:**
    * Verified full lifecycle: User uploads image -> Rails processes it -> stored in S3 -> URL returned to React -> rendered in Feed.
