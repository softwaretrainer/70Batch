import {test} from "@playwright/test";
import { General } from "../lib/General";

test.describe("Test Suite", () => {
 test("smoke", async ({ page }) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.login();
    await obj.logout();
}
);  
test("regression: Add New Employee", async ({ page }) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.login();
    await obj.addNewEmployee();
    await obj.logout();
}
); 
});