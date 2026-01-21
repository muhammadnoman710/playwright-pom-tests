import { BasePage } from './BasePage';

export class DropdownPage extends BasePage {

private fruitDropdown = this.page.locator('#fruits');
private heroDropdown = this.page.locator('#superheros')
private langDropdown = this.page.locator('#lang')

async open() {
    await this.navigateTo('https://letcode.in/test');
    await this.page.waitForLoadState('domcontentloaded')

    const card = this.page.locator('.card');
    await card.getByRole('link', { name: 'Drop-Down', exact:true }).click();
}

async selectFruit(fruit:string) {
    await this.fruitDropdown.selectOption({ label: fruit });
}

async selectSuperHero (hero:string) {
    await this.heroDropdown.selectOption({
        label:hero
    })
}

async selectProgramLang () {
    const optionCount = await this.langDropdown
    .locator('option')
    .count();

    await this.langDropdown.selectOption({index: optionCount - 1})
}
}