import { leapwork } from "./leapwork";

import { EmailPasswordLogin } from "@assets/Utilities/Email Password Login";
import { CreateNewAsset } from "@assets/Utilities/Create New Asset";
import { DeleteCreateRenameTeam } from "@assets/Utilities/Delete-Create-Rename Team";

leapwork.configuration({
  timeoutMs: Number(
    leapwork.team.settings.get("timeoutMs")
    ?? leapwork.workspace.settings.get("timeoutMs")
  ) || 5000,
  enableSelfHeal:
    (leapwork.team.settings.get("enableSelfHeal")
      ?? leapwork.workspace.settings.get("enableSelfHeal")) !== "false",
});

leapwork.variables.set("teamName", "Adapter");
leapwork.variables.set("userId", "user_52");

// ai-studio-step-id: pw1vs03ju0
await leapwork.step("Use test case: Email Password Login", async () => {
    return await EmailPasswordLogin();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pwyrpbaz00
await leapwork.step("Use test case: Delete-Create-Rename Team", async () => {
    return await DeleteCreateRenameTeam();
}, { action: "asset_reference", linkedAssetType: "test-case" });

leapwork.variables.set("assetName", "External adapter");
leapwork.variables.set("assetType", "New recording adapter");

// ai-studio-step-id: pwb5guge00
await leapwork.step("Use test case: Create New Asset", async () => {
    return await CreateNewAsset();
}, { action: "asset_reference", linkedAssetType: "test-case" });

leapwork.variables.set("assetName", "External adapter TC");
leapwork.variables.set("assetType", "New test case");

// ai-studio-step-id: pwjj1vap00
await leapwork.step("Use test case: Create New Asset", async () => {
    return await CreateNewAsset();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pwww55sg00
await leapwork.step("Click the Collapse chat button in the Leapwork Play interface", async () => {
    // Click button "Collapse chat"
    await page.getByRole('button', { name: 'Collapse chat' }).click();
}, { action: "click", continueOnFailure: true, enableSelfHeal: false, timeoutMs: 5000 });

// ai-studio-step-id: pw17a6q1n0
await leapwork.step("Click the Connect button to establish a remote browser session with Google Chromium", async () => {
    // Click button "Connect"
    await page.getByRole('button', { name: 'Connect' }).click();
}, { action: "click", relativeXpath: ".//div[2]/div[1]/div[1]/div[1]/div[3]/button" });

// ai-studio-step-id: pw6s50f400
await leapwork.step("Click the Record button to start recording the test case", async () => {
    // Click button "Record"
    await page.getByRole('button', { name: 'Record', exact: true }).click();
}, { action: "click", relativeXpath: ".//div[2]/div[1]/div[1]/div/div/button[@aria-label=\"Record\"]" });

// ai-studio-step-id: pw12hhux10
await leapwork.step("Click the \"Select recording adapter\" button showing \"Built-in adapter\" in the browser toolbar", async () => {
    // Click button "Select recording adapter"
    await page.getByRole('button', { name: 'Select recording adapter' }).click();
}, { action: "click", relativeXpath: ".//div[1]/div[2]/div[1]/div[3]/div/button[@aria-label=\"Select recording adapter\"]" });

// ai-studio-step-id: pw1bk4i980
await leapwork.step("Click the External adapter (TS-1) option in the recording adapter menu", async () => {
    // Click span
    await page.getByRole('button', { name: 'External adapter (TS-1)' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"remote-browser-adapter-menu\"]/button[4]/span" });

// ai-studio-step-id: pw1qa4ikz0
await leapwork.step("Validate the recording adapter selector shows 'Built-in adapter' on the Leapwork Play page", async () => {
    // Assert span contains "Built-in adapter"
    await expect(page.getByRole('button', { name: 'Select recording adapter' })).toContainText("Built-in adapter");
}, { action: "validate", relativeXpath: ".//div[2]/div[1]/div[3]/div/button[@aria-label=\"Select recording adapter\"]/span", enableXpath: false });

// Warning: Do not delete this step. It is linked to the validate step above.
// await leapwork.step("Get value from Built-in adapter", async () => {
//     // Get value from span
//     const lw_value = (await page.getByRole('button', { name: 'Select recording adapter' }).textContent())?.trim() ?? '';
//     leapwork.variables.set("lw_builtInAdapter", lw_value, leapwork.storage.LOCAL);
// }, { action: "get_value", enableXpath: false, relativeXpath: ".//div[2]/div[1]/div[3]/div/button[@aria-label=\"Select recording adapter\"]/span" });
