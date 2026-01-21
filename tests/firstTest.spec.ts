// import {test, expect} from '@playwright/test';
// import { error } from 'console';
    
// test('Edit button testcases', async ({page}) => {

//     await page.goto('https://letcode.in/test');
//     await expect (page).toHaveTitle(/Workspace | LetCode with Koushik/);
//     await page.getByRole('link', {name:'Edit'}).click();
//     await page.getByPlaceholder('Enter first & last name').fill('John Doe');

//     const textBox1 = await page.locator('#getMe').inputValue();
//     console.log('The value in the text box is: ' + textBox1);
 
//     await page.locator('#clearMe').clear();

//     await page.locator('#noEdit').isDisabled();

//     const textBox2 = page.locator('#dontwrite');
//     await expect(textBox2).toHaveValue('This text is readonly');
// })

// test ('Dropdown testcases', async ({page}) => {

//     await page.goto('https://letcode.in/test');
//     await expect (page).toHaveTitle(/Workspace | LetCode with Koushik/);

//     await page.getByRole('link', {name:' Drop-Down '}).click();

//     await page.locator('select#fruits').selectOption('0');

//     await page.locator('#superheros').selectOption('bt');

//     await page.locator('select#lang').selectOption('sharp');

//     const lang = await page.locator('select#lang option').allTextContents();
//     console.log(lang);
    
//     const country = await page.locator('#country').selectOption('India');
//     console.log(country);
// })

// test('Alert testcases', async ({ page }) => {

//   await page.goto('https://letcode.in/test');
//   await expect(page.getByRole('navigation', { name: 'main navigation' })).toBeVisible();

//   await page.getByRole('link', { name: 'Work-Space' }).click();
//   await expect(page.getByRole('heading', { name: 'Ready to be a Pro Engineer?' })).toBeVisible();

//   await page.getByRole('link', { name: 'Dialog' }).click();
//   await expect(page.getByRole('heading', { name: 'Alert' })).toBeVisible();

//     page.once('dialog', async (dialog) => {
//     await dialog.accept().catch(() => {});
//     });

//     await page.getByRole('button', { name: 'Simple Alert' }).click();

//     page.once('dialog', async (dialog) => {
//     console.log(`Dialog message: ${dialog.message()}`);
//     await dialog.dismiss().catch(() => {});
//     });

//     await page.getByRole('button', { name: 'Confirm Alert' }).click();

//     page.once('dialog', async (dialog) => {
//     await dialog.accept('Muhammad Noman').catch(() => {});
//     });

//     await page.getByRole('button', { name: 'Prompt Alert' }).click();
    
// });

// test ('Button testcases', async ({page}) => {
//     await page.goto('https://letcode.in/test');
//     await expect (page).toHaveTitle(/Workspace | LetCode with Koushik/);

//     await page.getByRole('link', {name:'Click'}).click();
//     await expect(page.getByRole('heading', {name: 'Button', exact: true})).toBeVisible();

//     await page.getByRole('button', {name: 'Disabled'}).isDisabled();
// })

// test('iFrame test cases', async ({ page }) => {

//     await page.goto('https://letcode.in/test');
//     await expect (page).toHaveTitle(/Workspace | LetCode with Koushik/);

//   await page.getByRole('link', { name: ' Inner HTML ' }).click();
//   await expect(page.getByRole('heading', { name: 'Frame' })).toBeVisible();

//   // Outer frame
//   const outerFrame = page.frameLocator('#firstFr');

//   // Wait for heading
//   await expect(
//     outerFrame.getByRole('heading', { name: 'Enter Details', exact: true })
//   ).toBeVisible();

//   // ---- IMPORTANT FIX ----
//   // Wait for inner iframe to appear inside the outer iframe
//   const innerFrame = outerFrame.frameLocator('#innerFrame');
//   await innerFrame.locator('input[name="fname"]').waitFor();

//   // Now interact safely
//   await innerFrame.locator('input[name="fname"]').fill('John');
//   await expect(innerFrame.locator('input[name="fname"]')).toHaveValue('John');

//   await innerFrame.locator('input[name="lname"]').fill('Doe');
//   await expect(innerFrame.locator('input[name="lname"]')).toHaveValue('Doe');

//   await innerFrame.locator('input[name="email"]').fill('test@yopmail.com');
//   await expect(innerFrame.locator('input[name="email"]')).toHaveValue('test@yopmail.com');
// });

// test ('Radio button testcases', async ({page}) => {
//   await page.goto('https://letcode.in/test');
//   await expect(page).toHaveTitle(/Workspace | LetCode with Koushik/);

//   await page.getByRole('link', {name:' Toggle '}).click();
//   await expect(page.getByRole('heading', {name: 'Radio & Checkbox', exact: true})).toBeVisible();

//   // First Radio Button
//   const selectOne = page.locator('input#yes');
//   await selectOne.check();

//   // Second Radio Button
//   const confirmOneSelected1 = page.locator('input#one');
//   const confirmOneSelected2 = page.locator('input#two');

//   await confirmOneSelected1.check();
//   await expect(confirmOneSelected1).toBeChecked();

//   await confirmOneSelected2.check();
//   await expect(confirmOneSelected2).toBeChecked();

//   // Third Radio Button
//   const bug1 = page.locator('input#nobug');
//   const bug2 = page.locator('input#bug');

//   await bug1.check();
//   await expect(bug1).toBeChecked();

//   await bug2.check();
//   await expect(bug2).toBeChecked();

//   if (await bug1.isChecked() && (await bug2.isChecked())) {
//     console.log ('Bug:"Both radio buttons can be selected at the same time"');
//   } else {
//     console.log('Only one radio button can be selected');
//   }

//    // Fourth Radio Button
//   const radio1 = page.locator('input#foo');
//   const radio2 = page.locator('input#notfoo');

//   if (await radio1.isChecked()) {
//     console.log ('Foo is selected');
//   } else if (await radio2.isChecked()) {
//     console.log('Bar is selected');
//   } else {
//     throw error ('Error: Neither Foo nor Bar is selected');
//   }

//   // Fifth Radio Button
//   const disableToggle = page.locator('input#maybe');
//   await disableToggle.isDisabled();

//   // Sixth Radio Button
//   const rememberMe = page.getByLabel('Remember me');
//   const isChecked = await rememberMe.isChecked();
//   console.log('Checkbox selected:', isChecked);

//   //Seventh Radio Button
//   const terms = page.getByLabel(' I agree to the ');
//   await terms.check();
// })