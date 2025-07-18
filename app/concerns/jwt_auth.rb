module JwtAuth
  extend ActiveSupport::Concern

  def jwt_authenticated?
    token = request.cookies["jwt_token"]

    return false unless token.present?

    begin
      jwt_payload = JWT.decode(token, Rails.application.secret_key_base, true, { algorithm: "HS256" }).first

      user = User.find(jwt_payload["user_id"])

      user.present?
    rescue JWT::DecodeError, JWT::ExpiredSignature, ActiveRecord::RecordNotFound => e
      Rails.logger.debug "JWT Authentication failed: #{e.message}"
      false
    end
  end

  def current_jwt_user
    token = request.cookies["jwt_token"]

    return nil unless token.present?

    begin
      jwt_payload = JWT.decode(token, Rails.application.secret_key_base, true, { algorithm: "HS256" }).first

      User.find(jwt_payload["user_id"])

    rescue JWT::DecodeError, JWT::ExpiredSignature, ActiveRecord::RecordNotFound => e
      Rails.logger.debug "JWT User lookup failed: #{e.message}"
      nil
    end
  end
end
