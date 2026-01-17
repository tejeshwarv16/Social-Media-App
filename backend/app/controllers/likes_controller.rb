class LikesController < ApplicationController
  include Secured

  def toggle
    post = Post.find(params[:post_id])
    like = post.likes.find_by(user: @current_user)

    if like
      like.destroy
      render json: { liked: false, count: post.likes.count }
    else
      post.likes.create!(user: @current_user)
      render json: { liked: true, count: post.likes.count }
    end
  end
end