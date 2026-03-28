import { expect, Locator, Page } from "playwright/test";

export class LoginPage {
    readonly page;
    readonly loginBtn: Locator;
    readonly url: string = 'https://the-internet.herokuapp.com';

    constructor(page: Page) {
        this.page = page;
        this.loginBtn = page.getByRole('button', { name: 'Login' })
    }

    async goTo(urlPage: string) {
        await this.page.goto(this.url + urlPage);
    }

    async auth(username: string, password: string) {
        await this.page.getByLabel('Username').fill(username);
        await this.page.getByLabel('Password').fill(password);
        await this.loginBtn.click();
    }

    async getMessageAfterLogin(text: string){
        await expect(this.page.getByText(text)).toBeVisible();
    }
}