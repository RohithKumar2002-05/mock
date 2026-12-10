import loginService from './authservice.js';
// const loginservice = new LoginService();
 async function login(req,res){



    const result =  await loginService.login("Rohith");

    return res.status(200).json({message:result});
}


export{login};