class CreateUsers < ActiveRecord::Migration[7.1]
  def change
    create_table :users do |t|
      t.string :cognito_id
      t.string :username
      t.string :email

      t.timestamps
    end
    add_index :users, :cognito_id
    add_index :users, :username
    add_index :users, :email
  end
end
