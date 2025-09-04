SELECT id, name, email, password, role, created_at, updated_at
FROM users 
ORDER BY id ASC
LIMIT $1 OFFSET $2;