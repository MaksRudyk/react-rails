# frozen_string_literal: true

class Users::SessionsController < Devise::SessionsController
  respond_to :json

  skip_before_action :verify_authenticity_token

  def create
    user = User.find_by(email: params[:user][:email])

    if user && user.valid_password?(params[:user][:password])
      sign_in(user)

      token = JWT.encode({ user_id: user.id, exp: 24.hours.from_now.to_i }, Rails.application.secret_key_base)

      response.set_cookie(:jwt_token, {
        value: token,
        httponly: true,
        secure: false, # Set to false for HTTP-only deployments
        samesite: :none, # More permissive for cross-origin requests
        path: "/",
        expires: 24.hours.from_now
      })

      render json: {
        status: {
          code: 200, message: "Logged in successfully.",
          data: { user: UserSerializer.new(current_user).as_json }
        }
      }, status: :ok
    else
      render json: {
        status: {
          code: 401, message: "Invalid email or password"
        }
      }, status: :unauthorized
    end
  end

  private

  def respond_with(current_user, _opts = {})
    render json: {
      status: {
        code: 200, message: "Logged in successfully.",
        data: { user: UserSerializer.new(current_user).as_json }
      }
    }, status: :ok
  end

  def respond_to_on_destroy
    token = request.cookies["jwt_token"]

    if token.present?
      begin
        jwt_payload = JWT.decode(token, Rails.application.secret_key_base, true, { algorithm: "HS256" }).first
        User.find(jwt_payload["user_id"])

        response.set_cookie(:jwt_token, {
          value: "",
          httponly: true,
          secure: false, # Set to false for HTTP-only deployments
          samesite: :none, # More permissive for cross-origin requests
          path: "/",
          expires: 1.day.ago
        })

        render json: {
          status: 200,
          message: "Logged out successfully."
        }, status: :ok
      rescue JWT::DecodeError, JWT::ExpiredSignature, ActiveRecord::RecordNotFound
        render json: {
          status: 401,
          message: "Invalid session."
        }, status: :unauthorized
      end
    else
      render json: {
        status: 401,
        message: "Couldn't find an active session."
      }, status: :unauthorized
    end
  end
end
