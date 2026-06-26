//import { getFinanceSummary } from '../controllers/financeController.js';
import express from 'express';
import {
  createFinance,
  getFinance,
  getAllFinances,
  updateFinance,
  deleteFinance,
  getFinanceSummary,
  getMonthlyFinance  
} from '../controllers/financeController.js';

const router = express.Router();

router.get("/summary", getFinanceSummary);


router.post('/', createFinance);
router.get('/', getAllFinances);
router.get('/:id', getFinance);
router.get("/monthly", getMonthlyFinance);
router.get("/summary", getFinanceSummary);
router.put('/:id', updateFinance);
router.delete('/:id', deleteFinance);


export default router;
