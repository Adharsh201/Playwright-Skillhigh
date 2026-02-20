import { LoginPage } from '../pages/loginPage';
import { test, expect } from '../fixtures/test-base';

test.describe('SkillHigh_Automation', () => {

  test('logging-test', async ({
    page,
    baseURL,
    email,
    password
  }) => {
    const login = new LoginPage(page);
  
    await login.navigate(baseURL!);
    await login.login(email,password);
    
  await page.getByRole('button', { name: 'Start Course' }).nth(3).click();
  await page.getByRole('button', { name: 'Start logging' }).click();
  await page.getByRole('textbox', { name: 'Write your daily learning' }).click();
  await page.getByRole('textbox', { name: 'Write your daily learning' }).fill('i learnt regording vlsi introduction basics good and clear explation');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Share on X' }).click();
  const page1 = await page1Promise;
  await page1.goto('https://x.com/intent/post?text=i%20mkskjsfkojaskfmalsfnml');
  await expect(page1.getByText('Want to log in first?')).toBeVisible();

  });

});
