import express from 'express';
import {sendResrvation} from '../controller/reservation.js'
const router=express.Router();

router.post("/send",sendResrvation );
export default router;