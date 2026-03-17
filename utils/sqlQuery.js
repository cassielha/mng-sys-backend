export const createRoleQuery = () => {
    return `CREATE TYPE role_type AS ENUM ('Manager', 'Developer', 'HR', 'Sale', 'Intern');`;
}
export const createEmployeeTableQuery = () => {
    return `CREATE TABLE employees_details (
    id SERIAL PRIMARY KEY, 
    name VARCHAR(100) NOT NULL, 
    email VARCHAR(100) NOT NULL UNIQUE, 
    age SMALLINT NOT NULL CHECK (age >= 18), 
    role role_type NOT NULL DEFAULT 'Intern',
    salary DECIMAL(8,2) NOT NULL);`;
}

export const getAllEmployeesQuery = () => {
    return `SELECT * FROM employees_details`;
}

export const createEmployeeQuery = () => {
    return `INSERT INTO employees_details (name, email, age, role, salary) 
    VALUES ($1, $2, $3, COALESCE($4::role_type, 'Intern'::role_type), $5) 
    RETURNING *;`;
}

export const getEmployeeQuery = () => {
    return `SELECT * FROM employees_details WHERE id = $1`;
}

export const updateEmployeeQuery = () => {
    return `UPDATE employees_details SET 
    name = COALESCE($1, name), 
    email = COALESCE($2, email), 
    age = COALESCE($3, age), 
    role = COALESCE($4::role_type, role), 
    salary = COALESCE($5, salary) 
    WHERE id = $6 RETURNING *`;
}

export const deleteEmployeeQuery = () => {
    return `DELETE FROM employees_details WHERE id = $1`;
}

export const getEmployeesWithPaginationQuery = () => {
    return `SELECT * FROM employees_details ORDER BY id LIMIT $1 OFFSET $2`;
}

export const getEmployeesCountQuery = () => {
    return `SELECT COUNT(*) FROM employees_details`;
}

export const searchEmployeesByNameQuery = () => {
    return `SELECT * FROM employees_details WHERE name ILIKE $1 ORDER BY id LIMIT $2 OFFSET $3`;
}

export const countSearchEmployeesByNameQuery = () => {
    return `SELECT COUNT(*) FROM employees_details WHERE name ILIKE $1`;
}

export const createNameIndexQuery = () => {
    return `CREATE INDEX IF NOT EXISTS idx_employee_name ON employees_details(name)`;
}

export const getEmployeeSuggestionsQuery = () => {
    return `SELECT DISTINCT name FROM employees_details WHERE name ILIKE $1 ORDER BY name LIMIT 10`;
}