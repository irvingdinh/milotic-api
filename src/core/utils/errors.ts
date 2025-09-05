export const serializeError = (error: Error) => {
  return {
    name: error.name,
    message: error.message,
    stack: error.stack,
  };
};
