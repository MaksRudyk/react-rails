class Api::PodcastsController < ApiController
  before_action :authenticate_user!, only: [ :create, :update, :destroy ]
  def index
    @podcasts = collection

    render json: @podcasts
  end

  def show
    @podcast = resource

    render json: @podcast
  end

  def create
    @podcast = Podcast.new(podcast_params)
    @podcast.user = current_jwt_user

    if @podcast.save
      render json: @podcast, status: :created
    else
      render json: @podcast.errors, status: :unprocessable_entity
    end
  end

  def update
    @podcast = resource

    if @podcast.update(podcast_params)
      render json: @podcast
    else
      render json: @podcast.errors, status: :unprocessable_entity
    end
  end

  def destroy
    @podcast = resource

    if @podcast.destroy
      head :no_content
    else
      render json: @podcast.errors, status: :unprocessable_entity
    end
  end

  private

  def collection
    Podcast.includes(:user).all
  end

  def resource
    collection.find(params[:id])
  end

  def podcast_params
    params.require(:podcast).permit(:title, :description, :audio_file)
  end
end
