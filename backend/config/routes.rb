Rails.application.routes.draw do
  defaults(format: :json) do
    mount(ActionCable.server => "/cable")

    scope("/api/v1") do
      resources(:listings, only: %i[index show]) do
        resources(:applications, controller: "listing_applications", only: [:index])
        resources(:inquiries, controller: "listing_inquiries", only: [:index])
        resources(:tours, controller: "listing_tours", only: [:index])
      end

      resource(:session, only: %i[create destroy show])
      get("up" => "rails/health#show", :as => :rails_health_check)
    end
  end
end
