import {expect, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import type { CountryCode, User } from "../types"; 
//import { CountryCode } from '../types/omnipizza';


export class LoginPage extends BasePage{
    readonly path = "/";

    //Object Repository
    private txtUsername: string = "username";
    private txtPassword: string = "password";
    private btnMarket: string = "market-";
    private btnSignIn: string = "login-button";
    private lblError: string = "login-error";

    //Accesor y Mutador - Getters y Setter 
    private get usernameInput():Locator{
        return this.tid(this.txtUsername);
       
    }

    private get passwordInput():Locator{
        return this.tid(this.txtPassword);
    }

    private get singInButton():Locator{
        return this.tid(this.btnSignIn);
    }

    private get errorMessage():Locator{
        return this.tid(this.lblError);
    }
    private marketFlag(countryCode: CountryCode): Locator{
        return this.tid(`${this.btnMarket}${countryCode}`);
    }

    async goTo(): Promise<void>{
        await this.page.goto(this.path)
    }
    //async typeUsername(userName:string): Promise<void>{
        //this.usernameInput.fill(userName);
    //}
    async selectMartket(code: CountryCode): Promise<void>{
        await this.marketFlag(code).click();
    }

    async loginAs(user: User): Promise<void>{
        await this.usernameInput.fill(user.username);
        await this.passwordInput.fill(user.password);
        await this.singInButton.click();
    }
    async loginMarket(user: User, code: CountryCode):Promise<void>{
        await this.selectMartket(code);
        await this.loginAs(user);
        await this.waitForUrl(/\/catalog/);

    }

}
