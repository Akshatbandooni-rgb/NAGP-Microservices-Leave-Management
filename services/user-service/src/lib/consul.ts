import Consul from 'consul'
import { config } from '../config'
import { logger } from './logger'

let consulClient: Consul | null = null

export async function registerService(): Promise<void> {
  if (!config.consulUrl) {
    logger.warn('CONSUL_URL is not configured; skipping Consul registration')
    return
  }

  const consulUrl = new URL(config.consulUrl)
  consulClient = new Consul({
    host: consulUrl.hostname,
    port: Number(consulUrl.port) || 8500,
    secure: consulUrl.protocol === 'https:'
  })

  const registration = {
    id: config.serviceName,
    name: config.serviceName,
    address: '127.0.0.1',
    port: config.port,
    check: {
      name: `${config.serviceName}-health`,
      http: `http://127.0.0.1:${config.port}/health`,
      interval: '10s',
      timeout: '5s'
    }
  }

  await consulClient.agent.service.register(registration)
  logger.info({ service: config.serviceName }, 'Registered service with Consul')
}

export async function deregisterService(): Promise<void> {
  if (!consulClient) {
    return
  }

  await consulClient.agent.service.deregister(config.serviceName)
  logger.info({ service: config.serviceName }, 'Deregistered service from Consul')
}
