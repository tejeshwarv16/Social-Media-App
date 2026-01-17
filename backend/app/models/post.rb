class Post < ApplicationRecord
  belongs_to :user
  
  # Milestone 5: Image attachment
  has_one_attached :image, dependent: :destroy
  
  # Milestone 7: Social Associations
  has_many :likes, dependent: :destroy
  has_many :comments, dependent: :destroy
  
  validates :title, presence: true
end