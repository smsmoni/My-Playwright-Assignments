/*Assignment: 2 Edit a Lead
1. Navigate to the url http://leaftaps.com/opentaps/control/main
2. Enter the username as ‘Demosalesmanager’
3. Enter the password as ‘crmsfa’
4. Click the Login button
5. Click CRM/SFA
6. Click Leads
7. Click Find Leads
8. Enter the first name
9. Click Find Leads button
10. Click the first resulting Lead ID
11. Click Edit
12. Edit Company name
13. Edit Annual Revenue
14. Edit Department
15. Enter Description
16. Click Update
17. Verify the edited fields and print the title of the page */


import  {test, expect } from "@playwright/test";

test('Create Lead using CSS Selector locators:', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.locator('#username').fill('Demosalesmanager');
    await page.locator('[name="PASSWORD"]').fill('crmsfa');
    await page.locator('.decorativeSubmit').click();
    await page.locator('text=CRM/SFA').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('text=Leads').first().click();
    await page.waitForLoadState('domcontentloaded');
    page.waitForTimeout(30000);
    await page.locator('text=Find Leads').nth(1).click();

    const count = await page.locator('').count();
    console.log('Count:', count);   
    await page.locator('.firstName').nth(1).fill('Test');
    await page.locator('.lastName').nth(1).fill('Lead 10');
    await page.locator('text=Find Leads').first().click();
    /*
    await page.locator('#createLeadForm_firstName').fill('Test');
    await page.locator('#createLeadForm_lastName').fill('Lead 10');
    await page.locator('[name="personalTitle"]').fill('Mr');
    await page.locator('#createLeadForm_generalProfTitle').fill('Mr');
    await page.locator('[name="annualRevenue"]').fill('1,00,000');
    await page.locator('[name="departmentName"]').fill('Automation');
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('0987654321');
    await page.locator('[class="smallSubmit"]').click();
    await page.waitForLoadState('domcontentloaded');

    
    let companyName = page.locator('#viewLead_companyName_sp');
    await expect(companyName).toContainText('TestLeaf');
    
    let firstName = page.locator('#viewLead_firstName_sp');
     await expect(firstName).toContainText('Test');

    let lastName = page.locator('#viewLead_lastName_sp');
    await expect(lastName).toContainText('Lead 10');

    let status = page.locator('#viewLead_statusId_sp');
    console.log('Status: ' + status.getText);


    let pageTitle = await page.title();
    console.log('Page Title : ' + pageTitle);
*/


})