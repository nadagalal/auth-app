import Joi from 'joi'

export const AppConfigSchema =  Joi.object({
    PORT: Joi.number().default(3000),
    JWT_SECRET: Joi.string().required(),
    MONGO_URI: Joi.string().uri().required(),
  })

  //Infer from Schema
  type Config = {
    port?: number;
    jwtSecret?: string;
    mongoUri?: string;
  }

  console.log("Mongo URI:", process.env.MONGO_URI);
  export const appConfig = () => ({
    port: process.env.PORT ? +process.env.PORT : undefined,
    jwtSecret: process.env.JWT_SECRET,
    mongoUri: process.env.MONGO_URI,
  }) as Config;