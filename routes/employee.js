import express from "express";
import { createEmployees, deleteEmployee, getEmployee, getAllEmployees, updateEmployee } from "../controllers/employee.js";

const router = express.Router();

router.get("/", getAllEmployees);

router.post("/", createEmployees);

router.get("/:id", getEmployee);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

export default router;
