const validateComplaint = (req, res, next) => {
  const { className, floor, complaint, section } = req.body;

  if (!className || !floor || !complaint || !section) {
    return res.status(400).json({
      success: false,
      message: 'All fields (className, floor, complaint, section) are required.',
    });
  }

  next();
};

module.exports = { validateComplaint };