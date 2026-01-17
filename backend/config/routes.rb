Rails.application.routes.draw do
  # 1. Health Check
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # 2. User Authentication & Profile
  # get '/api/users/me' is handled via the Nginx proxy
  get '/users/me', to: 'users#me'

  # 3. Post Resources & Social Interactions
  resources :posts do
    member do
      post 'toggle_like' # For Milestone 7 Likes
    end
    # Nested resource for Milestone 7 Comments
    resources :comments, only: [:create] 
  end
  # Defines the root path route ("/") if needed later
  # root "posts#index"
end
