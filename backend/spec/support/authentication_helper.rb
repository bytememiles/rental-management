module AuthenticationHelper
  def sign_in(user)
    post("/api/v1/session", params: {email: user.email, password: "password123"})
  end
end
