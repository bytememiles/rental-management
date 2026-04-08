Rails.application.config.middleware.insert_before(0, Rack::Cors) do
  allow do
    origins(ENV.fetch("CORS_ORIGIN", "http://localhost:4242"))

    resource(
      "*",
      credentials: true,
      headers: :any,
      methods: %i[delete get head options patch post put]
    )
  end
end
