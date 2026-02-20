import { test, expect } from '../fixtures/test-base';
import { LessonsPage } from '../pages/lessonsPage';
import { LoginPage } from '../pages/loginPage';

test.describe('SkillHigh_Automation', () => {

  test('demoDashboard-test', async ({
    page,
    baseURL,
    email,
    password
  }) => {

    const login = new LoginPage(page);
    
    const Lessons = new LessonsPage(page);

    await login.navigate(baseURL!);
    await login.login(email, password);

    await Lessons.openStartCourse();

  });

});
