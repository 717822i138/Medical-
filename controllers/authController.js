// controllers/authController.js
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  const { username, password } = req.body;
  // டேட்டாபேஸில் பயனர் இருக்கிறாரா எனப் பார்க்கவும்...
  const user = await User.findOne({ username, password });
  
  if (user) {
    const token = jwt.sign({ id: user._id, role: user.role }, 'SECRET_KEY');
    res.json({ token, role: user.role }); // ரோல்-ஐ பிரண்ட்-எண்டிற்கு அனுப்புவோம்
  } else {
    res.status(401).send("Invalid Credentials");
  }
};