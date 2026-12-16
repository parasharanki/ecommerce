
import User from "../model/user.js";

export async function userprofile(req, res) {
  try {
    const { name, email, description, address } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const user = await User.findOneAndUpdate(
      { authId: req.user.id },
      {
        authId: req.user.id,
        name,
        email,
        description,
        address,
        ...(req.file && { image: req.file.filename }),
      },
  
    );

    return res.status(200).json({
      message: "Profile saved successfully",
      user,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}