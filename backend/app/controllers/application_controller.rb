class ApplicationController < ActionController::API
  include Pagy::Method

  rescue_from CanCan::AccessDenied do
    render(json: {error: "Forbidden"}, status: :forbidden)
  end

  rescue_from ActiveRecord::RecordNotFound do
    render(json: {error: "Not found"}, status: :not_found)
  end

  private

  def current_ability
    @current_ability ||= Ability.new(current_user)
  end

  def current_user
    @current_user ||= User.find_by(id: session[:user_id])
  end

  def require_authentication
    render(json: {error: "Unauthorized"}, status: :unauthorized) unless current_user
  end
end
