admin_digest = BCrypt::Password.create("admintest")
owner_digest = BCrypt::Password.create("ownertest")

owner_users = Owner.order(:id).pluck(:id, :email).map do |owner_id, email|
  User.new(email: email, owner_id: owner_id, password_digest: owner_digest, role: "default")
end

users = [User.new(email: "admintest@example.com", password_digest: admin_digest, role: "admin")] + owner_users

User.import(
  users,
  on_duplicate_key_update: {
    conflict_target: [:email],
    columns: %i[owner_id password_digest role updated_at]
  }
)

Rails.logger.info("Seeded #{User.count} users")
