class User < ApplicationRecord
  has_secure_password

  belongs_to :owner, optional: true

  scope :owner, -> { where.not(owner_id: nil) }
end
