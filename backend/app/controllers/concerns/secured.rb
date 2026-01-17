module Secured
  extend ActiveSupport::Concern

  included do
    before_action :authenticate_request!
    rescue_from JWT::VerificationError, JWT::DecodeError, with: :unauthorized_request
  end

  private

  def authenticate_request!
    # 1. Get the token from the header (Bearer <token>)
    header = request.headers['Authorization']
    token = header.split(' ').last if header
    
    begin
      # 2. Verify with AWS keys
      decoded_token = JsonWebToken.verify(token)
      payload = decoded_token.first
      cognito_user_id = payload['sub']

      # 3. Find the local user
      @current_user = User.find_by(cognito_id: cognito_user_id)

      # 4. If user is in AWS but not in our DB (first login sync issue), handle it
      if @current_user.nil?
        render json: { errors: ['User not found in local DB. Sync required.'] }, status: :unauthorized
      end

    rescue JWT::ExpiredSignature
      render json: { errors: ['Token has expired'] }, status: :unauthorized
    rescue StandardError => e
      render json: { errors: ["Invalid token: #{e.message}"] }, status: :unauthorized
    end
  end

  def unauthorized_request
    render json: { errors: ['Not Authorized'] }, status: :unauthorized
  end
end
