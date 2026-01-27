import { BasePage } from "./BasePage"

export class RadioPage extends BasePage {

    private anyOneRadio = this.page.locator('#control')

    async open () {
        await this.navigateTo('https://letcode.in/test')
        await this.page.waitForLoadState('domcontentloaded')

        const card = this.page.locator('.card')
        await card.getByRole('link', {name: 'Toggle', exact: true}).click()
    }

    async selectAnyOne () {
        
    }
}