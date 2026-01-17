class User < ApplicationRecord
  has_many :posts, dependent: :destroy
  # Validations
  validates :username, presence: true, uniqueness: true
  validates :email, presence: true, uniqueness: true
  
  # The critical link to AWS
  validates :cognito_id, presence: true, uniqueness: true
  
  # Associations (We will add these later, but good to know)
  # has_many :posts
  # has_many :purchases
end