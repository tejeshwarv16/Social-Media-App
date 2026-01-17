class CheckoutController < ApplicationController
  include Secured
  
  def create
    # ⚠️ TEMPORARY DEBUGGING: Paste your ACTUAL key string inside the quotes
    Stripe.api_key = 'scam'

    user = @current_user

    session = Stripe::Checkout::Session.create({
      customer_email: user.email,
      payment_method_types: ['card'],
      line_items: [{
        price: 'pdscsac', # Ensure this ID is correct too
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: "http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/cancel",
    })

    render json: { url: session.url }
  end
end