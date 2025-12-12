import Joi from 'joi'

export const AppConfigSchema =  Joi.object({
    PORT: Joi.number().default(3000),
    JWT_SECRET: Joi.string().required(),
    MONGO_URI: Joi.string().uri().required(),
    LOGGING_LEVEL: Joi.string().required(),
    FRONTEND_URL: Joi.string().required(),
  })

  type Config = {
    port?: number;
    jwtSecret?: string;
    mongoUri?: string;
    loggingLevel?: string;
    frontendUrl?: string
  }

  export const appConfig = () => ({
    port: process.env.PORT ? +process.env.PORT : undefined,
    jwtSecret: process.env.JWT_SECRET,
    mongoUri: process.env.MONGO_URI,
    loggingLevel: process.env.LOGGING_LEVEL,
    frontendUrl: process.env.FRONTEND_URL
  }) as Config;