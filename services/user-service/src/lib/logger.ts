import os from 'os'
import pino, { Logger } from 'pino'
import { config } from '../config'

export function createLogger(serviceName: string): Logger {
  return pino({
    base: {
      pid: process.pid,
      hostname: os.hostname(),
      service: serviceName
    }
  })
}

export const logger = createLogger(config.serviceName)
