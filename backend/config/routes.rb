Rails.application.routes.draw do
  defaults(format: :json) do
    mount(ActionCable.server => "/cable")

    scope("/api/v1") do
      resources(:listings, only: %i[index show]) do
        resources(:applications, controller: "listing_applications", only: %i[index update])
        resources(:inquiries, controller: "listing_inquiries", only: %i[index update])
        resources(:tours, controller: "listing_tours", only: %i[index update])
        get("leads" => "listing_leads#index")
        get("leads/:email" => "listing_leads#show", constraints: {email: /[^\/]+/}, format: false)
      end

      resource(:session, only: %i[create destroy show])
      get("up" => "rails/health#show", :as => :rails_health_check)
    end
  end
end
