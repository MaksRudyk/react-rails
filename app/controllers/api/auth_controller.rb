# frozen_string_literal: true

class Api::AuthController < ApplicationController
  include JwtAuth

  def status
    render json: {
      authenticated: jwt_authenticated?,
      user: jwt_authenticated? ? current_jwt_user&.slice(:name, :email) : nil
    }
  end
end
