class Post < ApplicationRecord
  belongs_to :user
  
  # This single line connects the Post to AWS S3!
  has_one_attached :image
  
  validates :title, presence: true
end