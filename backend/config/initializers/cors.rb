Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    # Allow Port 5173 (Dev) AND Port 80 (Nginx/Production)
    origins 'http://localhost:5173', 'http://localhost'

    resource '*',
      headers: :any,
      methods: [:get, :post, :put, :patch, :delete, :options, :head]
  end
end