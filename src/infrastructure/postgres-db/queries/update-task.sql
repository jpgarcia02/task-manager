UPDATE tasks
SET title = $2, description = $3, status = $4
WHERE id = $1
RETURNING *;
