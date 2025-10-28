import { createGcpLoggingPinoConfig } from "@google-cloud/pino-logging-gcp-config";
import { PinoLogger } from "@mastra/loggers";
import * as pino from "pino";

const googleCloudPinoLogger = pino.pino(
  createGcpLoggingPinoConfig(
    {
      serviceContext: {
        service: "ai",
      },
    },
    {
      level: "debug",
    },
  ),
);

class GoogleCloudMastraLogger extends PinoLogger {
  setLogger(logger: pino.Logger) {
    this.logger = logger;
  }
}

const logger = new GoogleCloudMastraLogger({
  name: "Mastra",
  level: "debug",
});

if (process.env.NODE_ENV !== "development") {
  logger.setLogger(googleCloudPinoLogger);
}

export { logger };
