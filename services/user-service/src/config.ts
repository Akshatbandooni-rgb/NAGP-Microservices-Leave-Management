import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

const envSchema = z.object({
  PORT: z.string().optional(),
  JWT_SECRET: z.string().min(1),
  INTERNAL_SECRET: z.string().min(1),
  CONSUL_URL: z.string().optional(),
  RABBITMQ_URL: z.string().optional(),
  SERVICE_NAME: z.string().default('user-service'),
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().optional()
})

const env = envSchema.parse(process.env)

export const config = {
  port: Number(env.PORT ?? '3001'),
  jwtSecret: env.JWT_SECRET,
  internalSecret: env.INTERNAL_SECRET,
  consulUrl: env.CONSUL_URL,
  rabbitmqUrl: env.RABBITMQ_URL,
  serviceName: env.SERVICE_NAME,
  otelExporterOtlpEndpoint: env.OTEL_EXPORTER_OTLP_ENDPOINT
}
