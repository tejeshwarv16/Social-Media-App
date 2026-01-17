class UsersController < ApplicationController
  # 1. Lock this entire controller down. No token = No entry.
  include Secured

  # 2. GET /users/me
  def me
    # @current_user is set automatically by the 'Secured' concern
    render json: {
      user: {
        id: @current_user&.id,
        username: @current_user&.username,
        email: @current_user&.email,
        cognito_id: @current_user&.cognito_id
      }
    }
  end
end