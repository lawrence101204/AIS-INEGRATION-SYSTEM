const constructors = {
  Error,
  TypeError,
  ReferenceError,
  RangeError,
  SyntaxError,
};

const generateException = (type = "Error", message = "An error occurred.", statusCode = 500) => {
  const ErrorType = constructors[type] || Error;
  const error = new ErrorType(message);
  error.statusCode = statusCode;
  throw error;
};

export default generateException;
