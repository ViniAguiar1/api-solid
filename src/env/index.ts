import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['dev', 'test', 'production']).default('dev'),
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string().url().optional(),
  DATABASE_HOST: z.string().default('localhost'),
  DATABASE_PORT: z.coerce.number().default(5432),
  DATABASE_USER: z.string().default('postgres'),
  DATABASE_PASSWORD: z.string().default('postgres'),
  DATABASE_NAME: z.string().default('api-solid'),
  PRISMA_ACCELERATE_URL: z.string().optional(),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  console.error('❌ Invalid enviroment variables', _env.error.format())

  throw new Error('Invalid enviroment variables.')
}

const _parsedEnv = _env.data

// Construir DATABASE_URL se não for fornecida
if (!_parsedEnv.DATABASE_URL) {
  _parsedEnv.DATABASE_URL = `postgresql://${_parsedEnv.DATABASE_USER}:${_parsedEnv.DATABASE_PASSWORD}@${_parsedEnv.DATABASE_HOST}:${_parsedEnv.DATABASE_PORT}/${_parsedEnv.DATABASE_NAME}?schema=public`
}

export const env = _parsedEnv
