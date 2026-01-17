class PostsController < ApplicationController
  include Secured
  # ✅ FIX: This line is required to use 'url_for' in API-only controllers
  include Rails.application.routes.url_helpers

  def index
    # ✅ OPTIMIZATION: .with_attached_image prevents N+1 queries
    posts = Post.all.with_attached_image.order(created_at: :desc)
    
    render json: posts.map { |post|
      {
        id: post.id,
        title: post.title,
        # ✅ FIX: Generates a signed URL pointing to the Rails redirect controller
        image_url: post.image.attached? ? url_for(post.image) : nil
      }
    }
  end

  def create
    post = @current_user.posts.build(post_params)

    if post.save
      render json: { 
        id: post.id, 
        title: post.title, 
        image_url: post.image.attached? ? url_for(post.image) : nil
      }, status: :created
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    post = @current_user.posts.find(params[:id])
    
    # We use a separate logic for params to handle the image logic safely
    update_params = post_params

    # If no new image is provided (nil), remove it from params so we don't overwrite the existing one
    update_params.delete(:image) if update_params[:image] == 'null' || update_params[:image].blank?

    if post.update(update_params)
      render json: {
        id: post.id,
        title: post.title,
        body: post.body,
        # Return the new URL if updated, or keep the old one
        image_url: post.image.attached? ? url_for(post.image) : nil
      }
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    post = @current_user.posts.find(params[:id])
    post.destroy
    head :no_content
  end

  private

  def post_params
    params.permit(:title, :body, :image)
  end
end