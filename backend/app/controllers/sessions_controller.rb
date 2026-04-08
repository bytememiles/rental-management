class SessionsController < ApplicationController
  def create
    user = User.find_by(email: params[:email])

    if user&.authenticate(params[:password])
      start_session(user:)
    else
      render(json: {error: "Invalid email or password"}, status: :unauthorized)
    end
  end

  def destroy
    reset_session
    render(json: {status: "ok"})
  end

  def show
    user = User.find_by(id: session[:user_id]) if session[:user_id]

    if user
      render(json: user_json(user:))
    else
      render(json: {error: "Not authenticated"}, status: :unauthorized)
    end
  end

  private

  def start_session(user:)
    request.session_options[:expire_after] = 30.days if params[:remember]
    session[:user_id] = user.id
    render(json: user_json(user:))
  end

  def user_json(user:)
    {
      email: user.email,
      id: user.id,
      owner_id: user.owner_id,
      role: user.role
    }
  end
end
