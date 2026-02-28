import * as Joi from 'joi';

export const configValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'staging', 'production')
    .default('development'),
  NODE_PORT: Joi.number().default(3000),
  DATABASE_URL: Joi.string().required(),
});
