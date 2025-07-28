# frozen_string_literal: true

class Users::RegistrationsController < Devise::RegistrationsController
  respond_to :json

  skip_before_action :verify_authenticity_token

  def create
    build_resource(sign_up_params)

    if resource.save
      sign_in(resource)

      token = JWT.encode({ user_id: resource.id, exp: 24.hours.from_now.to_i }, Rails.application.secret_key_base)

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
          code: 200,
          message: "Signed up and logged in successfully."
        },
        data: {
          user: UserSerializer.new(resource).as_json
        }
      }, status: :ok
    else
      render json: {
        status: {
          message: "User couldn't be created successfully. #{resource.errors.full_messages.to_sentence}"
        }
      }, status: :unprocessable_entity
    end
  end

  private

  # def respond_with(current_user, _opts = {})
  #   if resource.persisted?
  #     render json: {
  #       status: { code: 200, message: "Signed up successfully." },
  #       data: UserSerializer.new(current_user).as_json
  #     }
  #   else
  #     render json: {
  #       status: { message: "User couldn't be created successfully. #{current_user.errors.full_messages.to_sentence}" }
  #     }, status: :unprocessable_entity
  #   end
  # end
end
