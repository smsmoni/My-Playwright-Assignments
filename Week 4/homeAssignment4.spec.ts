/*Assignment Details:
Automate interactions with frames, trigger alerts, and verify the displayed text based on
actions using Playwright on the given application.
Preconditions:
- Use page fixture
- Load the URL (https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm)
Assignment Requirements:
- Click Try it.
- Get the message, type and accept the alert.
- Retrieve the text “You pressed OK!” and verify it. */

import {test, expect } from "@playwright/test";

test('Learn frames using playwright',async({page})=>{
     page.on('dialog',async(alert)=>{

        const message = alert.message();
        console.log(message);


        const alertType = alert.type();
        console.log(alertType);

        

        switch (alertType) {
                case "confirm":
                await alert.accept()                
                break;
                case "prompt":
                    await alert.accept("Yuvarani")
            break;
            default:
                await alert.accept()
        }
    })

    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm');
    const frameLoc = page.frameLocator('[id="iframeResult"]');
    await frameLoc.getByRole('button',{name:'Try it', exact:true}).click();
    const alertActionMessage = frameLoc.locator('//p[@id="demo"]');
    
    expect(alertActionMessage).toHaveText('You pressed OK!');


}
)