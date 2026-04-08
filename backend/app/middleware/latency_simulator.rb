class LatencySimulator
  def initialize(app)
    @app = app
  end

  NGROK_HOST = ENV.fetch("NGROK_HOST", "nomad-dev.ngrok.app")

  def call(env)
    ms = latency_ms(env)
    sleep(ms / 1000.0) if ms.positive?
    @app.call(env)
  end

  private

  def latency_ms(env)
    param = Rack::Request.new(env).params["latency"]
    return param.to_i if param.present?
    return 0 if env["HTTP_HOST"]&.include?(NGROK_HOST)

    ENV.fetch("SIMULATED_LATENCY_MS", "0").to_i
  end
end
