const validateComplaint = (req, res, next) => {
  const { className, floor, complaint, section } = req.body;

  if (
    !className ||
    floor === undefined ||
    floor === null ||
    floor === '' ||
    !complaint ||
    !section
  ) {
    return res.status(400).json({
      success: false,
      message: 'All fields (className, floor, complaint, section) are required.',
    });
  }

  next();
};


// ... keep your existing validateComplaint function above ...

const validateStatusUpdate = (req, res, next) => {
  const { status } = req.body;
  const allowedStatuses = ['Pending', 'Resolved'];

  if (!status || !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be either 'Pending' or 'Resolved'.",
    });
  }

  next();
};

module.exports = {
  validateComplaint,
  validateStatusUpdate,
};

