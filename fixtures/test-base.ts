import { test as base } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export const test = base.extend<CustomFixtures>({
  baseURL: process.env.BASE_URL,
  email: process.env.USER_EMAIL!,
  password: process.env.USER_PASSWORD,
});

export { expect } from '@playwright/test';
