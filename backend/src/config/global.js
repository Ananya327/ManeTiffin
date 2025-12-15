export const RESPONSE = {
  SUCCESS: {
    code: 200,
    message: "everything is working as expected",
  },

  UNKNOWN_ERROR: {
    code: 500,
    message: "Something went wrong",
  },

  REQUIRED: {
    code: 201,
    message: "is required",
  },

  INVALID: {
    code: 202,
    message: "is invalid",
  },

  ALREADYEXIT: {
    code: 205,
    message: "Already existing",
  },

  // ⭐ IMPORTANT — ADD THIS
  NO_DATA: {
    code: 404,
    message: "No data found",
  },

  NOOWner: {
    code: 405,
    message: "No Owner found",
  },

  MULTER_ERR: {
    code: 207,
    message: "Invalid file type",
  },

  ACCESS_ERR: {
    code: 208,
    message: "Access denied",
  },
};
