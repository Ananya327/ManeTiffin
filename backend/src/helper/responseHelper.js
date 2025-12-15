export const send = (res, response, data = {}, pageData = {}) => {
  // If success code = 200 → return 200
  // Otherwise return HTTP 400 for all errors
  const statusCode = response.code === 200 ? 200 : 400;

  return res.status(statusCode).json({
    message: data.message || response.message, 
    code: response.code,
    pageData: pageData,
    data: data,
  });
};

export const setErrmsg = (response, param) => {
  return {
    code: response.code,
    message: `${param}, ${response.message}`,
  };
};
