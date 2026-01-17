module Secured
  extend ActiveSupport::Concern

  included do
    before_action :authenticate_request!
    rescue_from JWT::VerificationError, JWT::DecodeError, with: :unauthorized_request
  end

  private

  def authenticate_request!
    header = request.headers['Authorization']
    token = header.split(' ').last if header
    
    begin
      decoded_token = JsonWebToken.verify(token)
      payload = decoded_token.first
      cognito_user_id = payload['sub']

      # 1. Try to find the user
      @current_user = User.find_by(cognito_id: cognito_user_id)

      # 2. If user is missing, AUTO-CREATE them from the token data
      if @current_user.nil?
        @current_user = User.create!(
          cognito_id: cognito_user_id,
          email: payload['email'],
          # Fallback if username isn't in the token
          username: payload['cognito:username'] || payload['username'] || "user_#{cognito_user_id[0..4]}"
        )
      end

    rescue JWT::ExpiredSignature
      render json: { errors: ['Token has expired'] }, status: :unauthorized
    rescue ActiveRecord::RecordInvalid => e
      # If creation fails (e.g. duplicate email), return error
      render json: { errors: [e.message] }, status: :unprocessable_entity
    rescue StandardError => e
      render json: { errors: ["Invalid token: #{e.message}"] }, status: :unauthorized
    end
  end

  def unauthorized_request
    render json: { errors: ['Not Authorized'] }, status: :unauthorized
  end
end