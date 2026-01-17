class User < ApplicationRecord
  # Existing auth logic
  has_many :posts, dependent: :destroy
  
  # Milestone 7: Social Associations
  has_many :likes, dependent: :destroy
  has_many :comments, dependent: :destroy
  
  validates :cognito_id, presence: true, uniqueness: true
  validates :email, presence: true, uniqueness: true
end