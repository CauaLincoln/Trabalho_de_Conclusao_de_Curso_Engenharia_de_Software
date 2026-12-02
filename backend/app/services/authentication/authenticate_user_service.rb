module Authentication
  class AuthenticateUserService
    Result = Struct.new(:success?, :user, :token, :error)

    def initialize(email, password)
      @email = email
      @password = password
    end

    def call
      user = User.find_by(email: @email&.downcase)

      if user&.authenticate(@password)
        token = JsonWebToken.encode(user_id: user.id)
        Result.new(true, user, token, nil)
      else
        Result.new(false, nil, nil, "Credenciais inválidas")
      end
    end
  end
end
