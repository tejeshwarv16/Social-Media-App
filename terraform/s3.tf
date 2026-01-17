resource "aws_s3_bucket" "media" {
  # CHANGE THIS NAME to be unique!
  bucket = "social-platform-media-tejes-2026" 

  tags = {
    Name        = "Social Media Assets"
    Environment = "Dev"
  }
}

# Allow public read access (for now, so users can see images)
resource "aws_s3_bucket_public_access_block" "media_public" {
  bucket = aws_s3_bucket.media.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}
