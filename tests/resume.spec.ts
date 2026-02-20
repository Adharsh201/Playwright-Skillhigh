
import { LoginPage } from '../pages/loginPage';
import { ResumePage} from '../pages/resumePage';
import { test, expect } from '../fixtures/test-base';

test.describe('SkillHigh_Automation', () => {

  test('resume-test', async ({
    page,
    baseURL,
    email,
    password
  }) => {
    const login = new LoginPage(page);
    const resume = new ResumePage(page);

    await login.navigate(baseURL!);
    await login.login(email,password);
    await resume.openResume();

  });
});
