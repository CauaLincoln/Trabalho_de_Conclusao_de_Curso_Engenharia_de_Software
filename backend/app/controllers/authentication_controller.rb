class AuthenticationController < ApplicationController
  skip_before_action :authorize_request, only: :login

  def login
    result = Authentication::AuthenticateUserService.new(params[:email], params[:password]).call

    if result.success?
      render json: {
        token: result.token,
        user: {
          id: result.user.id,
          email: result.user.email,
          name: result.user.name
        }
      }, status: :ok
    else
      render json: { error: result.error }, status: :unauthorized
    end
  end
end
