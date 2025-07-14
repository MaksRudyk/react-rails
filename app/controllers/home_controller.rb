class HomeController < ApplicationController
  def index
    @home_props = { name: "Stranger" }
  end

  def dashboard
    @home_props = { name: "Stranger" }
    render :index
  end

  def team
    @home_props = { name: "Stranger" }
    render :index
  end

  def projects
    @home_props = { name: "Stranger" }
    render :index
  end

  def calendar
    @home_props = { name: "Stranger" }
    render :index
  end
end
