import { BrowserContext, Page , expect } from '@playwright/test';
import { test } from '../fixtures/test-fixture';
import { HomePage } from '../pages/HomePage';
import { CourseraPlusPage } from '../pages/CourseraPlusPage';
import { Logger } from '../utils/logger';

test.describe.configure({ mode: 'serial' });

let context: BrowserContext;
let page: Page;
let home: HomePage;
let plusPage: CourseraPlusPage;

test.beforeAll(async ({ browser }) => {
  try {
    Logger.log('Scenario started4');
    context = await browser.newContext();
    page = await context.newPage();
    home = new HomePage(page);
    plusPage = new CourseraPlusPage(page);
  } catch (error) {
    Logger.error(`Error in beforeAll: ${(error as Error).message}`);
    throw error;
  }
});

test.afterAll(async () => {
  try {
    await context.close();
    Logger.log('Scenario finished4');
  } catch (error) {
    Logger.error(`Error in afterAll: ${(error as Error).message}`);
    throw error;
  }
});

test('Plus: open and log pricing', async () => {
  try {
    await home.goto();
    await home.openCourseraPlus();
    const prices = await plusPage.getPricing();
    const plans = await plusPage.getPlan();
    const count=prices.length;
    for(let i=0;i<count;i++){
      const plan = plans[i] ?? '';
      const price = prices[i] ?? '';
      Logger.log(`${plan}: ${price}`);
    }
  } catch (error) {
    Logger.error(`Error in Plus: open and log pricing: ${(error as Error).message}`);
    throw error;
  }
});

test('validate pricing again', async () => {
  const plans = await plusPage.getPlan();
  const prices = await plusPage.getPricing();
  const planPricing = plans.map((plan, i) => `${plan}: ${prices[i]}`); 
  expect(planPricing).toEqual([
     'Single learning program: ₹1,699', 
     'Coursera Plus Monthly: ₹2,099', 
     'Coursera Plus Annual: ₹13,999' ]);
});


