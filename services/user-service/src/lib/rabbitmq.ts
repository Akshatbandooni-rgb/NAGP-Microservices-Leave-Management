import {
  connect as amqpConnect,
  ChannelWrapper,
  AmqpConnectionManager,
  Channel
} from 'amqp-connection-manager'
import { UserCreatedEvent } from '@leave-mgmt/shared'
import { config } from '../config'
import { logger } from './logger'

let connection: AmqpConnectionManager | null = null
let channelWrapper: ChannelWrapper | null = null

export async function connectRabbitMq(): Promise<void> {
  if (!config.rabbitmqUrl) {
    throw new Error('RABBITMQ_URL is required to connect RabbitMQ')
  }

  connection = amqpConnect([config.rabbitmqUrl])
  const wrapper = connection.createChannel({
    json: true,
    setup(channel: Channel) {
      return channel.assertExchange('user.events', 'topic', { durable: true })
    }
  })

  channelWrapper = wrapper
  wrapper.on('connect', () => logger.info('RabbitMQ channel connected'))
  wrapper.on('error', (error) => logger.error(error, 'RabbitMQ channel error'))

  await wrapper.waitForConnect()
}

export function getChannel(): ChannelWrapper {
  if (!channelWrapper) {
    throw new Error('RabbitMQ channel has not been initialized')
  }
  return channelWrapper
}

export function publishUserCreated(event: UserCreatedEvent): void {
  if (!channelWrapper) {
    logger.warn({ event }, 'RabbitMQ is not connected; skipping user.created publish')
    return
  }

  logger.info({ event }, 'Publishing user.created event')
  channelWrapper.publish('user.events', 'user.created', Buffer.from(JSON.stringify(event)), {
    persistent: true
  })
}
