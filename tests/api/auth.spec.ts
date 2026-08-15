import { test, expect } from "@playwright/test";
import { AuthService } from "../../services";
import usersJson from "../../data/users.json" with {type: "json"};
import type {User} from "../../types"

const users = usersJson as User[];
const standardUser = users.find((u) => u.username === "standard_user")!;
const API_URL = process.env.API_URL ?? "https://omnipizza-frontend.onrender.com";

test.describe("Auth services test", () => {
    let auth: AuthService;

    test.beforeAll(async ()=> {
        auth = await AuthService.create (API_URL);
    });

    test("Successful login returns token", async() => {
        const res=await auth.login(standardUser);
        expect (res.access_token).toBeTruthy();
        expect(typeof res.access_token).toBe("string")
    })

    test.afterAll(async () => {
        await auth.dispose();
    })

})