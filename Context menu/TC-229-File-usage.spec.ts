import { leapwork } from "./leapwork";

import { CreateAccountWithEmail } from "@assets/Utilities/Create Account with Email";
import { RandomTeam, teamName } from "@assets/Utilities/random-team";
import { EmailPasswordLogin } from "@assets/Utilities/Email Password Login";
import { DeleteAllTeams } from "@assets/Utilities/Delete All Teams";
import { CreateNewTeam } from "@assets/Utilities/Create New Team";
import { CreateNewAsset } from "@assets/Utilities/Create New Asset";
import { DeleteCreateRenameTeam } from "@assets/Utilities/Delete-Create-Rename Team";

leapwork.variables.set("descriptionOutline", "Upload sample file", leapwork.storage.LOCAL);
const lw__descriptionOutline = leapwork.variables.get("descriptionOutline", leapwork.storage.LOCAL) as string;

leapwork.configuration({
  timeoutMs: Number(
    leapwork.team.settings.get("timeoutMs")
    ?? leapwork.workspace.settings.get("timeoutMs")
  ) || 5000,
  enableSelfHeal:
    (leapwork.team.settings.get("enableSelfHeal")
      ?? leapwork.workspace.settings.get("enableSelfHeal")) !== "false",
  enableXpath:
    (leapwork.team.settings.get("enableXpath")
      ?? leapwork.workspace.settings.get("enableXpath")) !== "false",
  chromiumArgs:
    leapwork.team.settings.get("chromiumArgs")
      ?? leapwork.workspace.settings.get("chromiumArgs")
      ?? ["--deny-permission-prompts",
          "--disable-notifications"
        ],
  chromiumPrefs: leapwork.team.settings.get("chromiumPrefs")
      ?? leapwork.workspace.settings.get("chromiumPrefs")
      ?? { "credentials_enable_service": false,
          "profile":
          {
            "password_manager_enabled": false,
            "password_manager_leak_detection": false
          }
        },
});

leapwork.variables.set("userId", "user_55");
leapwork.variables.set("teamName", teamName);
leapwork.variables.set("assetType", "New test case");
leapwork.variables.set("assetName", "New test");

// ai-studio-step-id: pw1i22keo0
await leapwork.step("Use test case: Email Password Login", async () => {
    return await EmailPasswordLogin();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pwyrpbaz00
await leapwork.step("Use test case: Delete-Create-Rename Team", async () => {
    return await DeleteCreateRenameTeam();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pwb5guge00
await leapwork.step("Use test case: Create New Asset", async () => {
    return await CreateNewAsset();
}, { action: "asset_reference", linkedAssetType: "test-case" });

leapwork.variables.set("assetType", "New file");
leapwork.variables.set("assetName", "sample");

// ai-studio-step-id: pwbkg9t000
await leapwork.step("Use test case: Create New file Asset ", async () => {
    return await CreateNewAsset();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pw1a04uvq0
await leapwork.step("Double-click the \"TC-1 New test\" item in the Leapwork Play explorer", async () => {
    // Double-click "New test"
    await page.getByText('TC-1New test').first().dblclick();
}, { action: "dblclick", relativeXpath: ".//div[2]/div[3]/div[1]/div[2]/div[1]/div" });

// ai-studio-step-id: pw1vucmfr0
await leapwork.step("Right-click VariablesReferences", async () => {
    // Right-click div
    await page.getByText('VariablesReferences').click({ button: 'right' });
}, { action: "click", relativeXpath: ".//div/div[2]/div[2]/div[2]/div[1]/div[2]" });

// ai-studio-step-id: pwldbyoo00
await leapwork.step("Click Insert step to add a step below step 1", async () => {
    // Click span
    await page.getByText('Insert step').click();
}, { action: "click", relativeXpath: ".//div[2]/div[2]/div[@aria-label=\"Context menu\"]/div/span/span[2]" });

// ai-studio-step-id: pwqdg7m900
await leapwork.step("Click the Description / outline text box", async () => {
    // Click textbox "Description / outline"
    await page.getByRole('textbox', { name: 'Description / outline' }).click();
}, { action: "click", relativeXpath: ".//div[2]/div[2]/div/div[2]/label[1]/textarea" });

// ai-studio-step-id: pw13erbic0
await leapwork.step(`Fill the Description / outline field with "${lw__descriptionOutline}"`, async () => {
    // Fill textbox "Description / outline"
    await page.getByRole('textbox', { name: 'Description / outline' }).fill(String(lw__descriptionOutline));
}, { action: "input", relativeXpath: ".//div[2]/div[2]/div/div[2]/label[1]/textarea" });

// ai-studio-step-id: pwa3p1t300
await leapwork.step("Fill the Playwright code", async () => {
const editor = page.locator('.monaco-editor:visible')
 
await page.evaluate(async (text) => {
  await navigator.clipboard.writeText(text);
}, `leapwork.files.path('FL-1');`);
 
await editor.click();
await page.keyboard.press("Control+A");
await page.keyboard.press(process.platform === "darwin" ? "Meta+V" : "Control+V");
 
}, { action: "click" });

// ai-studio-step-id: pw5pugk900
await leapwork.step("Click Insert step in the step insertion dialog", async () => {
    // Click button "Insert step"
    await page.getByRole('button', { name: 'Insert step', exact: true }).click();
}, { action: "click", relativeXpath: ".//div[2]/div[2]/div[2]/div/div[3]/button[2]" });

// ai-studio-step-id: pw1rtqr6g0
await leapwork.step("Right-click the sample item labeled FL-1", async () => {
    // Right-click "sample"
    await page.getByText('sample').first().click({ button: 'right' });
}, { action: "click", relativeXpath: ".//div[3]/div[1]/div[2]/div[2]/div/span[4]" });

// ai-studio-step-id: pwlpmjw500
await leapwork.step("Validate the 'Usage' menu item on the Leapwork Play page shows 'Usage'", async () => {
    // Assert span contains "Usage"
    await expect(page.getByText('Usage')).toContainText("Usage");
}, { action: "validate", relativeXpath: ".//div[2]/div[2]/div[@aria-label=\"Context menu\"]/div[2]/span/span", enableXpath: false });

// Warning: Do not delete this step. It is linked to the validate step above.
// await leapwork.step("Get value from Usage", async () => {
//     // Get value from span
//     const lw_value = (await page.getByText('Usage').textContent())?.trim() ?? '';
//     leapwork.variables.set("lw_usage", lw_value, leapwork.storage.LOCAL);
// }, { action: "get_value", enableXpath: false, relativeXpath: ".//div[2]/div[2]/div[@aria-label=\"Context menu\"]/div[2]/span/span" });

// ai-studio-step-id: pw7vguis00
await leapwork.step("Click Usage to view test cases using the sample file", async () => {
    // Click span
    await page.getByText('Usage').click();
}, { action: "click", relativeXpath: ".//div[2]/div[2]/div[@aria-label=\"Context menu\"]/div[2]/span/span" });

// ai-studio-step-id: pw1xsj3rx0
await leapwork.step("Validate that the Leapwork Play page shows “New test” for TC-1", async () => {
    // Assert span contains "New test"
    await expect(page.getByRole('button', { name: 'TC-1 New test' })).toContainText("New test");
}, { action: "validate", relativeXpath: ".//div/div[2]/ul/li/button/span[2]", enableXpath: false });

// Warning: Do not delete this step. It is linked to the validate step above.
// await leapwork.step("Get value from New test", async () => {
//     // Get value from span
//     const lw_value = (await page.getByRole('button', { name: 'TC-1 New test' }).textContent())?.trim() ?? '';
//     leapwork.variables.set("lw_newTest", lw_value, leapwork.storage.LOCAL);
// }, { action: "get_value", enableXpath: false, relativeXpath: ".//div/div[2]/ul/li/button/span[2]" });
