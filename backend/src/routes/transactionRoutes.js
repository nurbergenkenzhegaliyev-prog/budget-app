import { Router } from "express";
import {
  addExpense,
  addIncome,
  getExpenses,
  getIncomes,
  getStats,
} from "../controllers/transactionController.js";

const router = Router();

router.get("/stats", getStats);

router.get("/expenses", getExpenses);
router.post("/expenses", addExpense);

router.get("/incomes", getIncomes);
router.post("/incomes", addIncome);

export default router;
