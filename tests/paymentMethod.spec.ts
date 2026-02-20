import { test, expect } from '../fixtures/test-base';
import { LoginPage } from '../pages/loginPage';
import { PaymentPage } from '../pages/paymentPage';
import { ProgramsPage } from '../pages/programsPage';
import { CoursePage } from '../pages/coursePage';

test.describe('SkillHigh_Automation', () => {

  test('paymentMethod-test', async ({
    page,
    baseURL,
    email,
    password
  }) => {

    const login = new LoginPage(page);
    const programs = new ProgramsPage(page);
    const payments = new PaymentPage(page);

    await login.navigate(baseURL!);
    await login.login(email, password);

    await programs.openPrograms();
    await programs.openCyberSecurity();
    await payments.openEnrollNow();

  });

});
