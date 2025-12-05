/**
 * Custom Error Class
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Global Error Handler Middleware
 * Handles all errors in the application
 */
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Development vs Production error responses
  if (process.env.NODE_ENV === 'development') {
    // Detailed error in development
    res.status(err.statusCode).json({
      success: false,
      status: err.status,
      error: err.message,
      stack: err.stack,
      details: err
    });
  } else {
    // Production error response
    if (err.isOperational) {
      // Operational, trusted error: send message to client
      res.status(err.statusCode).json({
        success: false,
        error: err.message
      });
    } else {
      // Programming or unknown error: don't leak error details
      console.error('ERROR 💥:', err);
      res.status(500).json({
        success: false,
        error: 'Something went wrong on the server'
      });
    }
  }
};

/**
 * Async Handler Wrapper
 * Catches async errors and passes them to error handler
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Not Found Handler
 * Handles 404 errors
 */
const notFound = (req, res, next) => {
  const error = new AppError(`Route ${req.originalUrl} not found`, 404);
  next(error);
};

/**
 * Database Error Handler
 * Handles Sequelize-specific errors
 */
const handleSequelizeError = (err) => {
  if (err.name === 'SequelizeValidationError') {
    const messages = err.errors.map(e => e.message);
    return new AppError(`Validation error: ${messages.join(', ')}`, 400);
  }
  
  if (err.name === 'SequelizeUniqueConstraintError') {
    const field = err.errors[0].path;
    return new AppError(`${field} already exists`, 400);
  }
  
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return new AppError('Related record not found', 400);
  }
  
  return new AppError('Database error occurred', 500);
};

module.exports = {
  AppError,
  errorHandler,
  asyncHandler,
  notFound,
  handleSequelizeError
};

