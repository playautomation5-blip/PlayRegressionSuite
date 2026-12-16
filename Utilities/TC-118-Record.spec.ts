import { leapwork } from "./leapwork";

import { AddEnvToATestCase } from "@assets/Utilities/Add Env to a test case";

// ai-studio-step-id: 76751a44
await leapwork.step("Use test case: Add Env to a test case", async () => {
    return await AddEnvToATestCase();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pw1hcx7ap0
await leapwork.step("Click the Connect button for the Google Chromium browser", async () => {
    // Click button "Connect"
    await page.getByRole('button', { name: 'Connect' }).waitFor({ state: 'visible' })
    await page.getByRole('button', { name: 'Connect' }).click();
}, { action: "click" });

// ai-studio-step-id: pw1pohsbs0
await leapwork.step("Click the Record button", async () => {
    // Click button "Record"
    // await expect(page.getByRole('button', { name: 'Record' })).toBeEnabled({ timeout: 30000 });
    await page.getByRole('button', { name: 'Record' }).click();
}, { action: "click" });

// ai-studio-step-id: pwvawpxl00
await leapwork.step("Click the video canvas showing 'Waiting for video stream...'", async () => {
    // Click canvas
    await page.locator('canvas').first().click();
}, { action: "click" });

// ai-studio-step-id: pwuvzdmc00
await leapwork.step("Click the video canvas showing \"Waiting for video stream...\"", async () => {
    // Click canvas
    await page.locator('canvas').first().click();
}, { action: "click" });

// ai-studio-step-id: pw9ues4n00
await leapwork.step("Click the video canvas in the Browser panel", async () => {
    // Click canvas
    await page.locator('canvas').first().click();
}, { action: "click" });

// ai-studio-step-id: pw18aqw0i0
await leapwork.step("Click the video stream canvas in AI Studio", async () => {
    // Click canvas
    await page.locator('canvas').first().click();
}, { action: "click" });

// ai-studio-step-id: pwhs63s100
await leapwork.step("Click the video stream canvas in Leapwork AI Studio", async () => {
    // Click canvas
    await page.locator('canvas').first().click();
}, { action: "click" });

// ai-studio-step-id: pwqrp7in00
await leapwork.step("Click the Test case steps content area in Leapwork AI Studio", async () => {
    // Click div
    await page.locator('.testcase-main-content').click();
}, { action: "click" });

// ai-studio-step-id: pwunt1ko00
await leapwork.step("Click the Stop recording button in the test case editor", async () => {
    // Click button "Stop recording"
    await expect(page.getByRole('button', { name: 'Stop recording' })).toBeEnabled({ timeout: 30000 });
    await page.getByRole('button', { name: 'Stop recording' }).click();
}, { action: "click" });

// await leapwork.step("Validate that the Record button shows 'Record' on the Leapwork Play page", async () => {
//     // Assert button "Record" contains "Record"
//     await expect(page.getByRole('button', { name: 'Record' })).toContainText("Record");
// }, { action: "validate" });

// ai-studio-step-id: pwacr7us00
await leapwork.step("Click the Disconnect button in the cloud browser panel", async () => {
    // Click button "Disconnect"
    await page.getByRole('button', { name: 'Disconnect' }).click();
}, { action: "click" });

// ai-studio-step-id: pwcwfqbl00
await leapwork.step("Validate the Connect button shows 'Connect' on the Leapwork Play page", async () => {
    // Assert button "Connect" contains "Connect"
    await expect(page.getByRole('button', { name: 'Connect' })).toContainText("Connect");
}, { action: "validate" });