require 'net/http'
require 'json'

class JsonWebToken
  def self.verify(token)
    JWT.decode(token, nil, true, { # Verify the signature
      algorithm: 'RS256',
      iss: "https://cognito-idp.#{ENV['AWS_REGION']}.amazonaws.com/#{ENV['AWS_COGNITO_POOL_ID']}",
      verify_iss: true,
      jwks: self.jwks_loader
    })
  end

  def self.jwks_loader
    @jwks_loader ||= lambda do |options|
      # We cache the keys in memory so we don't hit AWS on every request
      @cached_keys ||= begin
        jwks_url = "https://cognito-idp.#{ENV['AWS_REGION']}.amazonaws.com/#{ENV['AWS_COGNITO_POOL_ID']}/.well-known/jwks.json"
        response = Net::HTTP.get(URI(jwks_url))
        keys = JSON.parse(response)['keys']
        { keys: keys }
      end
    end
  end
end
