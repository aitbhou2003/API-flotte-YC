const jwt = require("jsonwebtoken");

require("dotenv").config();

const generateToken = (userId,userRole,userFName,userLName) => {
  const token = jwt.sign(
    {
      userId : userId,
      userRole : userRole,
      userFullName : userFName+" "+userLName
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );

  return token

//   res.cookie("jwt", token, {
//     maxAge: 15 * 24 * 60 * 60 * 1000,
//     httpOnly: true,
//     sameSite: "strict",
//     secure: process.env.NODE_ENV !== "development",
//   });
};

const verifyToken = (token)=>{
    return jwt.verify(token, process.env.JWT_SECRET)
}


module.exports ={
    generateToken,
    verifyToken
}