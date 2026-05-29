import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { AppError } from '../errors/AppError'
import { logger } from '../lib/logger'

export function errorHandlerMiddleware(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  const correlationId = req.correlationId ?? ''

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      details: err.details,
      correlationId
    })
    return
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation failed',
      details: err.errors,
      correlationId
    })
    return
  }

  logger.error({ err, correlationId }, 'Unhandled error')
  res.status(500).json({
    error: 'Internal error',
    correlationId
  })
}
