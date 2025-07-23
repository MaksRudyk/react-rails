class ApiController < ActionController::API
  include JwtAuth

  protected

  def authenticate_user!
    render json: { error: "Unauthorized" }, status: :unauthorized if !jwt_authenticated?
  end
end
