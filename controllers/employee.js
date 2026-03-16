import { query } from "../utils/connectToDB.js";
import {
    createRoleQuery,
    createEmployeeTableQuery,
    getAllEmployeesQuery,
    createEmployeeQuery,
    getEmployeeQuery,
    updateEmployeeQuery,
    deleteEmployeeQuery
} from "../utils/sqlQuery.js";
import { createError } from "../utils/error.js";

export async function getAllEmployees(req, res, next) {
    try {
        const result = await query("SELECT to_regclass('employees_details')");
        if (result.rows[0].to_regclass === null) {
            await query(createRoleQuery());
            await query(createEmployeeTableQuery());
        }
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
        if (data.rows.length === 0) {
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


