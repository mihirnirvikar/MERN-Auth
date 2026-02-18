import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    return res.status(401).json({ message: "Unauthorized. Login Again" });
  }

  try {
    const tokenDecoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { userId: tokenDecoded.id };

    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "Unauthorized. Login Again" });
  }
};

export default userAuth;
