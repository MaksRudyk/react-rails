class Api::PodcastsController < ApiController
  def index
    @podcasts = Podcast.all

    render json: PodcastSerializer.new(@podcasts).serializable_hash
  end

  def show
    @podcast = Podcast.find(params[:id])

    render json: PodcastSerializer.new(@podcast).serializable_hash
  end

  def create
    @podcast = Podcast.new(podcast_params)
    @podcast.user = current_jwt_user

    if @podcast.save
      render json: PodcastSerializer.new(@podcast).serializable_hash, status: :created
    else
      render json: @podcast.errors, status: :unprocessable_entity
    end
  end

  private

  def podcast_params
    params.require(:podcast).permit(:title, :description)
  end
end
