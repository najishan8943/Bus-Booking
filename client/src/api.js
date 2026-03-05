import axios from 'axios'

async function signupPage(data){
    try{
      const res =  await axios.post('http://localhost:3000/api/users',data)
      return res.data
    }catch(err){
    console.log(err.message);
    }
}

async function loginPage(data) {
  try {
    const res = await axios.post( 'http://localhost:3000/login/userlogin', data );
    return res.data;
  } catch (err) {
    throw err;   
  }
}

async function sendOtp(data){
  try{
    const res =await axios.post ('http://localhost:3000/api/useremail',data)
    return res.data
  }catch(err){
    console.log(err.message);
    
  }
}

async function verifyOtp(data){
    try {
    const res = await axios.post('http://localhost:3000/api/verifyotp', data);
    return res.data; 
  } catch (err) {
    console.log(err.message);
  }
}

async function resetPassword(data){
try{
  const res = await axios.post('http://localhost:3000/api/reset',data)
  return res.data;
}catch(err){
  console.log(err.message);
}
}


async function getdetails(data){
try{
 const res = await axios.get('http://localhost:3000/bus/getdatas',data)
 return res.data
}catch(err){
  console.log(err.message);  
}
}


export {signupPage,loginPage,sendOtp,verifyOtp,resetPassword,getdetails}