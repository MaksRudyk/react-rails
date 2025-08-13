module JwtAuthGraphql
  def jwt_authenticated_in_graphql?
    request = context[:request]
    return false unless request

    token = request.cookies["jwt_token"]
    return false unless token.present?

    begin
      jwt_payload = JWT.decode(token, Rails.application.secret_key_base, true, { algorithm: "HS256" }).first
      @current_user_id = jwt_payload["user_id"]

      true
    rescue JWT::DecodeError => e
      Rails.logger.error "JWT Decode Error: #{e.message}"

      false
    end
  end
end
