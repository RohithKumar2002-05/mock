import router from 'express';
import { login } from './authcontroller.js';
const authRouter = router();



authRouter.post('/login',login);

export default authRouter;



