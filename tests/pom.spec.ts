import { expect, test } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { Market, User, Currency} from "../types";
import marketJson from "../data/markets.json" with {type:"json"};
import usersJson from "../data/users.json" with {type: "json"}; 


const markets = marketJson as Market [];
const users = usersJson as User [];

const standarUser = users.find((user) =>user.username == "standard_user");

//Guard Clause
if (!standarUser){
    throw new Error ("data/users.json does not contain a user with username 'standard_user'. Check the data send before runing")
}

const currencySymbol: Partial <Record <Currency, string>> = {
    MXN: "$",
    JYP: "￥"
}

test.describe("Smoke parametrized by market", () =>{
    for(const market of markets) {
        test(`TC-${market.code} - login + catalog in market ${market.code}`, async ({page})=> {
            //Arrage
                    await page.goto("/"); 
                    
                    //Act
                    await page.getByTestId("username-desktop").fill(standarUser.username);             
                    await page.getByTestId("password-desktop").fill(standarUser.password);          
                    await page.getByTestId(`market-${market.code}`).click();
                    await page.getByTestId("login-button-desktop").click();
            
                     //Assert
      await expect(page).toHaveURL(/\/catalog/);

      const symbol = currencySymbol[market.currency];
      if(!symbol) return;

      await expect (page.locator("body")).toContainText(symbol);

    });
  }
});



