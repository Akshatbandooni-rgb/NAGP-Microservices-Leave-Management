import { setupTelemetry } from "./lib/telemetry";

setupTelemetry();

import express from "express";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import { correlationIdMiddleware } from "./middleware/correlationId.middleware";
import { errorHandlerMiddleware } from "./middleware/errorHandler.middleware";
import { connectRabbitMq } from "./lib/rabbitmq";
import { registerService, deregisterService } from "./lib/consul";
import { config } from "./config";
import { logger } from "./lib/logger";

const app = express();

app.use(express.json());
app.use(correlationIdMiddleware);
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: config.serviceName,
    timestamp: new Date().toISOString(),
  });
});

app.use(errorHandlerMiddleware);

process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled rejection");
  process.exit(1);
});

process.on("uncaughtException", (error) => {
  logger.error({ error }, "Uncaught exception");
  process.exit(1);
});

process.on("SIGTERM", async () => {
  logger.info("SIGTERM received, deregistering service");
  try {
    await deregisterService();
  } catch (error) {
    logger.error({ error }, "Failed to deregister service");
  } finally {
    process.exit(0);
  }
});

async function bootstrap(): Promise<void> {
  if (config.rabbitmqUrl) {
    await connectRabbitMq();
  } else {
    logger.warn("RABBITMQ_URL is not configured; skipping RabbitMQ connection");
  }
  await registerService();

  app.listen(config.port, () => {
    console.log(`User service listening on port ${config.port}`);
    logger.info({ port: config.port }, "User service listening");
  });
}

void bootstrap().catch((error) => {
  logger.error({ error }, "Failed to start user service");
  process.exit(1);
});
