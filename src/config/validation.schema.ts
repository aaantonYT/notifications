import z from 'zod';

export enum Env {
  Development = 'development',
  Production = 'production',
  Stage = 'stage',
}

export default z.object({
  // Node
  NODE_ENV: z.enum(Env).default(Env.Development),

  // Rabbitmq
  RMQ_URL: z.string().nonempty(),
  RMQ_QUEUE: z.string().nonempty(),

  // SMTP
  SMTP_HOST: z.string().nonempty(),
  SMTP_PORT: z.coerce.number(),
  SMTP_USERNAME: z.string().nonempty(),
  SMTP_PASSWORD: z.string().nonempty(),
  SMTP_FROM_ADDRESS: z.string().nonempty(),
  SMTP_SECURE: z.string().transform((v) => v === 'true'),
});
