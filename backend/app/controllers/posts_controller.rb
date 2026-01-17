class PostsController < ApplicationController
  include Secured

  # GET /posts
  def index
    # We load everything at once to prevent N+1 queries
    posts = Post.all.with_attached_image.includes(:user, :likes, comments: :user).order(created_at: :desc)
    
    render json: posts.map { |post|
      {
        id: post.id,
        title: post.title,
        image_url: post.image.attached? ? url_for(post.image) : nil,
        author: post.user.username,
        author_id: post.user.id,
        created_at: post.created_at,
        likes_count: post.likes.count,
        liked_by_me: post.likes.exists?(user_id: @current_user.id),
        # Map the nested comments for the frontend
        comments: post.comments.map { |c| 
          { id: c.id, body: c.body, author: c.user.username, created_at: c.created_at } 
        }
      }
    }
  end
  # POST /posts
  def create
    post = @current_user.posts.build(post_params)

    if post.save
      render json: { 
        id: post.id, 
        title: post.title, 
        image_url: post.image.attached? ? url_for(post.image) : nil,
        author: @current_user.username,
        likes_count: 0,
        liked_by_me: false
      }, status: :created
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /posts/:id
  def update
    # Ensure a user can only edit their own post
    post = @current_user.posts.find(params[:id])
    if post.update(post_params)
      render json: post
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /posts/:id
  def destroy
    # Ensure a user can only delete their own post
    post = @current_user.posts.find(params[:id])
    post.destroy
    head :no_content
  end

  # POST /posts/:id/toggle_like
  # New action for Milestone 7 to handle Liking/Unliking
  def toggle_like
    post = Post.find(params[:id])
    like = post.likes.find_by(user: @current_user)

    if like
      like.destroy
      render json: { liked: false, likes_count: post.likes.count }
    else
      post.likes.create!(user: @current_user)
      render json: { liked: true, likes_count: post.likes.count }
    end
  end

  private

  def post_params
    params.permit(:title, :body, :image)
  end
end