import { cleanEnv, str, num, defaultReporter, url, bool } from 'envalid'
import * as dotenv from 'dotenv'

dotenv.config()

const env = cleanEnv(
  process.env,
  {
    HOST: str({
      default: '',
    }),
    PORT: num({
      default: 3000,
    }),
    API_URL: url({
      default: 'http://localhost:3000',
    }),
    FRONTEND_URL: url({
      devDefault: 'http://localhost:3000',
    }),
    S3_URL: str({
      devDefault: 'http://minio.localhost:3000',
    }),
    S3_BUCKET: str({
      devDefault: 'images',
    }),
    S3_REGION: str({
      devDefault: 'us-east-1',
    }),
    S3_ACCESS_KEY_ID: str({
      devDefault: 'minio',
    }),
    S3_SECRET_ACCESS_KEY: str({
      devDefault: 'miniostorage',
    }),
    S3_FORCE_PATH_STYLE: bool({
      devDefault: false,
    }),
    S3_CUSTOM_DOMAIN: str({
      default: '',
    }),
  },
  {
    reporter: result =>
      defaultReporter(result, {
        onError: () => {
          console.error('Some features might not work properly.')
        },
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        logger: console.error.bind(console),
      }),
  },
)

const {
  HOST,
  PORT,
  API_URL,
  FRONTEND_URL,
  S3_URL,
  S3_BUCKET,
  S3_REGION,
  S3_ACCESS_KEY_ID,
  S3_SECRET_ACCESS_KEY,
  S3_FORCE_PATH_STYLE,
  S3_CUSTOM_DOMAIN,
  isDev,
  isProd,
} = env

export {
  HOST,
  PORT,
  API_URL,
  FRONTEND_URL,
  S3_URL,
  S3_BUCKET,
  S3_REGION,
  S3_ACCESS_KEY_ID,
  S3_SECRET_ACCESS_KEY,
  S3_FORCE_PATH_STYLE,
  S3_CUSTOM_DOMAIN,
  isDev,
  isProd,
}
