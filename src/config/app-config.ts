import Joi from 'joi'

export const AppConfigSchema =  Joi.object({
    PORT: Joi.number().default(3000),
    JWT_SECRET: Joi.string().required(),
    MONGO_URI: Joi.string().uri().required(),
    LOGGING_LEVEL: Joi.string().required(),
  })

  //Infer from Schema
  type Config = {
    port?: number;
    jwtSecret?: string;
    mongoUri?: string;
    loggingLevel?: string;
  }

  export const appConfig = () => ({
    port: process.env.PORT ? +process.env.PORT : undefined,
    jwtSecret: process.env.JWT_SECRET,
    mongoUri: process.env.MONGO_URI,
    loggingLevel: process.env.LOGGING_LEVEL,
  }) as Config;