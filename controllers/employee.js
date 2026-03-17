import { query } from "../utils/connectToDB.js";
import {
    createRoleQuery,
    createEmployeeTableQuery,
    getAllEmployeesQuery,
    createEmployeeQuery,
    getEmployeeQuery,
    updateEmployeeQuery,
    deleteEmployeeQuery,
    getEmployeesWithPaginationQuery,
    getEmployeesCountQuery,
    searchEmployeesByNameQuery,
    countSearchEmployeesByNameQuery,
    createNameIndexQuery,
    getEmployeeSuggestionsQuery
} from "../utils/sqlQuery.js";
import { createError } from "../utils/error.js";

export async function getAllEmployees(req, res, next) {
    try {
        const result = await query("SELECT to_regclass('employees_details')");
        if (result.rows[0].to_regclass === null) {
            await query(createRoleQuery());
            await query(createEmployeeTableQuery());
        }
        // Ensure index is created
        await query(createNameIndexQuery());

        const { rows } = await query(getAllEmployeesQuery());
        res.status(200).json(rows);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, "Count not get all employees details"));
    }
}

export async function getEmployee(req, res, next) {
    try {
        const { id } = req.params;
        const data = await query(getEmployeeQuery(), [id]);
        if (data.rows.length === 0) {
            return next(createError(404, "Employee not found"));
        }
        res.status(200).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Count not get employee details: ${error.message}`));
    }
}

export async function updateEmployee(req, res, next) {
    try {
        const { id } = req.params;
        const { name, email, age, role, salary } = req.body;
        const result = await query(updateEmployeeQuery(), [name, email, age, role, salary, id]);
        if (result.rows.length === 0) {
            return next(createError(404, "Employee not found"));
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Count not update employee: ${error.message}`));
    }
}
export async function deleteEmployee(req, res, next) {
    try {
        const { id } = req.params;
        const data = await query(deleteEmployeeQuery(), [id]);
        if (!data.rowCount) {
            return next(createError(404, "Employee not found"));
        }
        res.status(200).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Count not delete employee: ${error.message}`));
    }
}
export async function createEmployees(req, res, next) {
    try {
        const { name, email, age, role, salary } = req.body;
        if (!name || !email || !age || !salary) {
            return next(createError(400, "Missing required fields"));
        }
        const data = await query(createEmployeeQuery(), [name, email, age, role, salary]);
        res.status(201).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Count not create employee: ${error.message}`));
    }
}

export async function getEmployeesWithPagination(req, res, next) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { rows: employees } = await query(getEmployeesWithPaginationQuery(), [limit, offset]);
        const { rows: countResult } = await query(getEmployeesCountQuery());
        
        const total = parseInt(countResult[0].count);
        const totalPages = Math.ceil(total / limit);

        res.status(200).json({
            employees,
            pagination: {
                total,
                page,
                limit,
                totalPages
            }
        });
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Could not get employees with pagination: ${error.message}`));
    }
}

export async function searchEmployees(req, res, next) {
    try {
        const name = req.query.name || "";
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const searchPattern = `%${name}%`;

        const { rows: employees } = await query(searchEmployeesByNameQuery(), [searchPattern, limit, offset]);
        const { rows: countResult } = await query(countSearchEmployeesByNameQuery(), [searchPattern]);
        
        const total = parseInt(countResult[0].count);
        const totalPages = Math.ceil(total / limit);

        res.status(200).json({
            employees,
            pagination: {
                total,
                page,
                limit,
                totalPages
            }
        });
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Could not search employees: ${error.message}`));
    }
}

export async function getEmployeeSuggestions(req, res, next) {
    try {
        const name = req.query.name || "";
        const searchPattern = `${name}%`; // Start with for suggestions is usually better, or use %${name}% if you prefer

        const { rows } = await query(getEmployeeSuggestionsQuery(), [`%${name}%`]);
        
        const suggestions = rows.map(row => row.name);

        res.status(200).json(suggestions);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, `Could not get suggestions: ${error.message}`));
    }
}





