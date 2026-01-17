class AddPremiumToPosts < ActiveRecord::Migration[7.1]
  def change
    add_column :posts, :is_premium, :boolean, default: false
  end
end