require "rails_helper"

RSpec.describe "Sessions", type: :request do
  let!(:user) { create(:user, email: "test@example.com", password: "password123") }

  describe "POST /session" do
    it "returns user JSON with valid credentials" do
      post("/api/v1/session", params: {email: "test@example.com", password: "password123"})

      expect(response).to(have_http_status(:ok))
      expect(response.content_type).to(include("application/json"))

      body = JSON.parse(response.body)
      expect(body["email"]).to(eq("test@example.com"))
      expect(body["id"]).to(eq(user.id))
      expect(body["role"]).to(eq("default"))
      expect(body.keys).to(match_array(%w[email id owner_id role]))
    end

    it "sets a session cookie" do
      post("/api/v1/session", params: {email: "test@example.com", password: "password123"})

      expect(response).to(have_http_status(:ok))
      expect(response.headers["Set-Cookie"]).to(include("_interview_session"))
    end

    it "sets a persistent cookie when remember is true" do
      post("/api/v1/session", params: {email: "test@example.com", password: "password123", remember: true})

      expect(response).to(have_http_status(:ok))
      expect(response.headers["Set-Cookie"]).to(include("expires="))
    end

    it "returns 401 with invalid password" do
      post("/api/v1/session", params: {email: "test@example.com", password: "wrong"})

      expect(response).to(have_http_status(:unauthorized))

      body = JSON.parse(response.body)
      expect(body["error"]).to(eq("Invalid email or password"))
    end

    it "returns 401 with nonexistent email" do
      post("/api/v1/session", params: {email: "nobody@example.com", password: "password123"})

      expect(response).to(have_http_status(:unauthorized))
    end
  end

  describe "GET /session" do
    it "returns user JSON when logged in" do
      post("/api/v1/session", params: {email: "test@example.com", password: "password123"})
      get("/api/v1/session")

      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["email"]).to(eq("test@example.com"))
      expect(body["id"]).to(eq(user.id))
    end

    it "returns 401 when not logged in" do
      get("/api/v1/session")

      expect(response).to(have_http_status(:unauthorized))

      body = JSON.parse(response.body)
      expect(body["error"]).to(eq("Not authenticated"))
    end
  end

  describe "DELETE /session" do
    it "clears the session and returns ok" do
      post("/api/v1/session", params: {email: "test@example.com", password: "password123"})
      delete("/api/v1/session")

      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["status"]).to(eq("ok"))
    end

    it "prevents subsequent authenticated requests" do
      post("/api/v1/session", params: {email: "test@example.com", password: "password123"})
      delete("/api/v1/session")
      get("/api/v1/session")

      expect(response).to(have_http_status(:unauthorized))
    end
  end
end
