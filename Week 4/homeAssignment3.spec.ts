/*1. Navigate to the URL: http://leaftaps.com/opentaps/control/main
2. Enter the username as Demosalesmanager
3. Enter the password as crmsfa
4. Click the Login button
5. Click CRM/SFA
6. Click Leads
7. Click Create Lead
8. Fill the Company Name
9. Fill the First Name
10. Fill the Last Name
11. Fill the Salutation
12. Fill the Title
13. Fill the Annual Revenue
14. Fill the Department
15. Fill the Phone Number
16. Click Create Lead button*/

import {test,expect } from "@playwright/test";

test('Create Lead using CSS Selector locators:', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox',{name:'Username', exact:true}).fill('democsr2');
    await page.getByRole('textbox',{name:'Password', exact:true}).fill('crmsfa');
    await page.getByRole('button',{name:'Login', exact:true}).click();
    await page.getByText('CRM/SFA').click();
    await page.waitForLoadState('domcontentloaded');
    await page.getByText('Leads',{exact:true}).click(); 
    await page.getByRole('link',{name:'Create Lead', exact:true}).click();
    await page.waitForLoadState('domcontentloaded');
 
    await page.locator('#createLeadForm_companyName').fill('TestLeaf');
    await page.locator('#createLeadForm_firstName').fill('Test');
    await page.locator('#createLeadForm_lastName').fill('Lead 11');
    await page.locator('[name="personalTitle"]').fill('Mr');
    await page.locator('#createLeadForm_generalProfTitle').fill('Mr');
    await page.locator('[name="annualRevenue"]').fill('1,00,000');
    await page.locator('[name="departmentName"]').fill('Automation');
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('0987654321');
    await page.getByRole('button', { name: 'Create Lead' }).click();
    await page.waitForLoadState('domcontentloaded');

    
    let companyName = page.locator('#viewLead_companyName_sp');
    await expect(companyName).toContainText('TestLeaf');
    
    let firstName = page.locator('#viewLead_firstName_sp');
     await expect(firstName).toContainText('Test');

    let lastName = page.locator('#viewLead_lastName_sp');
    await expect(lastName).toContainText('Lead 11');

    let status = await page.locator('#viewLead_statusId_sp').textContent();
    console.log('Status: ' + status);


    let pageTitle = await page.title();
    console.log('Page Title : ' + pageTitle);



})