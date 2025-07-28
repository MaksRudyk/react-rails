# frozen_string_literal: true

Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins Rails.env.development? ? [ "http://localhost:3000", "http://127.0.0.1:3000" ] : [ "http://209.38.254.39" ]

    resource "*",
      headers: :any,
      methods: [ :get, :post, :put, :patch, :delete, :options, :head ],
      credentials: true # This is crucial for cookies to work
  end
end
