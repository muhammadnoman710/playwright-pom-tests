import { test, expect } from '@playwright/test';
import { DropdownPage } from '../models/DropdownPage';

test('User can select fruit from dropdown', async ({ page }) => {
  const dropdownPage = new DropdownPage(page);

  //Actions first.  Assertions last.

  await dropdownPage.open();
  await dropdownPage.selectFruit('Apple');
    
  await expect(page).toHaveURL(/dropdown/);
});

test('User can select hero from dropdown', async ({ page }) => {
  const dropdownPage = new DropdownPage(page);

  //Actions first.  Assertions last.

  await dropdownPage.open();
  await dropdownPage.selectSuperHero('Batwoman')
    
  await expect(page).toHaveURL(/dropdown/);
});

test('User can select lang from dropdown', async ({ page }) => {
  const dropdownPage = new DropdownPage(page);

  //Actions first.  Assertions last.

  await dropdownPage.open();
  await dropdownPage.selectProgramLang();
  console.log(dropdownPage.selectProgramLang);

  await expect(page).toHaveURL(/dropdown/);
});