class CommentsController < ApplicationController
  include Secured

  def create
    post = Post.find(params[:post_id])
    comment = post.comments.build(body: params[:body], user: @current_user)

    if comment.save
      render json: { 
        id: comment.id, 
        body: comment.body, 
        author: @current_user.username,
        created_at: comment.created_at 
      }, status: :created
    else
      render json: { errors: comment.errors.full_messages }, status: :unprocessable_entity
    end
  end
end