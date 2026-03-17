import express from "express";
import { createEmployees, deleteEmployee, getEmployee, getAllEmployees, updateEmployee, getEmployeesWithPagination, searchEmployees, getEmployeeSuggestions } from "../controllers/employee.js";

const router = express.Router();

router.get("/", getAllEmployees);

router.get("/pagination", getEmployeesWithPagination);

router.get("/suggestions", getEmployeeSuggestions);

router.get("/search", searchEmployees);

router.post("/", createEmployees);

router.get("/:id", getEmployee);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

export default router;
