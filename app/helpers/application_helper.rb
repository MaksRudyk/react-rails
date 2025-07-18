module ApplicationHelper
  include JwtAuth

  def current_nav_page
    case request.path
    when root_path, dashboard_path
      "dashboard"
    when team_path
      "team"
    when projects_path
      "projects"
    when calendar_path
      "calendar"
    else
      "dashboard"
    end
  end
end
