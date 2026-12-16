import { leapwork } from "./leapwork";

leapwork.variables.set("searchForProductsBrandsAndMore", "iphone", leapwork.storage.LOCAL);
const lw__searchForProductsBrandsAndMore = leapwork.variables.get("searchForProductsBrandsAndMore", leapwork.storage.LOCAL) as string;

leapwork.variables.set("search", "iphone", leapwork.storage.LOCAL);
const lw__search = leapwork.variables.get("search", leapwork.storage.LOCAL) as string;

leapwork.variables.set("searchForProductsBrandsAndMore2", "iphone 17 pro", leapwork.storage.LOCAL);
const lw__searchForProductsBrandsAndMore2 = leapwork.variables.get("searchForProductsBrandsAndMore2", leapwork.storage.LOCAL) as string;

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

// ai-studio-step-id: pwcfnpsg00
await leapwork.step("Click the \"Shop products\" link on the Leap & Leash Pet Market homepage", async () => {
    // Click link "Shop products"
    await page.getByRole('link', { name: 'Shop products' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"heroSection\"]/div[2]/div/div/a" });

// ai-studio-step-id: pw1s5ahgh0
await leapwork.step("Click the \"View details for Low-Track Cloud Litter, $22.00\" product card", async () => {
    // Click button "View details for Low-Track Cloud Litter, $22.00"
    await page.getByRole('button', { name: 'View details for Low-Track' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"productGrid\"]/article[@aria-label=\"View details for Low-Track Cloud Litter, $22.00\"]" });

// ai-studio-step-id: pw1lvroz40
await leapwork.step("Click the Add to cart button for Low-Track Cloud Litter in the product dialog", async () => {
    // Click button "Add to cart"
    await page.getByRole('button', { name: 'Add to cart' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"productDialogContent\"]/div/div[2]/button" });

// ai-studio-step-id: pw1e5bwaf0
await leapwork.step("Click the View details button for Window Perch Cat Tree, $64.00 in the product grid", async () => {
    // Click button "View details for Window Perch Cat Tree, $64.00"
    await page.getByRole('button', { name: 'View details for Window Perch' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"productGrid\"]/article[@aria-label=\"View details for Window Perch Cat Tree, $64.00\"]" });

// ai-studio-step-id: pw190vkv20
await leapwork.step("Click the Add to cart button for Window Perch Cat Tree ($64.00) in the product dialog", async () => {
    // Click button "Add to cart"
    await page.getByRole('button', { name: 'Add to cart' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"productDialogContent\"]/div/div[2]/button" });

// ai-studio-step-id: pw1ul1ulf0
await leapwork.step("Click the Close cart button in the cart header", async () => {
    // Click button "Close cart"
    await page.getByRole('button', { name: 'Close cart' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"closeCart\"]" });

// ai-studio-step-id: pwtu4o6s00
await leapwork.step("Switch to tab \"practice-automation.com/window-operations\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_f73p13KN",
      title: "practice-automation.com/window-operations/",
      url: "https://practice-automation.com/window-operations/",
      fromTabKey: "tab_eH5pBUNP",
      toTabKey: "tab_f73p13KN",
      switchSequence: 1,
      openedByTabKey: "tab_eH5pBUNP",
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pww06tqt00
await leapwork.step("Click the New Tab button to open a new browser tab.", async () => {
    // Click button "New Tab"
    await page.getByRole('button', { name: 'New Tab' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"post-1147\"]/div/p[3]/button" });

// ai-studio-step-id: pwdkddxm00
await leapwork.step("Switch to tab \"automateNow | The Best FREE Software Online Training Platform\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_5edZjXQR",
      title: "automateNow | The Best FREE Software Online Training Platform",
      url: "https://automatenow.io/",
      fromTabKey: "tab_f73p13KN",
      toTabKey: "tab_5edZjXQR",
      switchSequence: 2,
      openedByTabKey: "tab_f73p13KN",
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pwyafqb300
await leapwork.step("Click the Close button on the dialog overlay", async () => {
    // Click button "Close"
    await page.getByRole('button', { name: 'Close' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"body\"]/div[4]/div[2]/div[@aria-label=\"automateNow asks for your consent to use your personal data to:\"]/div[1]/button[@aria-label=\"Close\"]", continueOnFailure: true });

// ai-studio-step-id: pw2ii70t00
await leapwork.step("Switch to tab \"Window Operations | Practice Automation\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_f73p13KN",
      title: "Window Operations | Practice Automation",
      url: "https://practice-automation.com/window-operations/",
      fromTabKey: "tab_5edZjXQR",
      toTabKey: "tab_f73p13KN",
      switchSequence: 3,
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pw10ubtiu0
await leapwork.step("Click the New Tab button on the Window Operations page", async () => {
    // Click b
    await page.getByRole('button', { name: 'New Tab' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"post-1147\"]/div/p[3]/button/b" });

// ai-studio-step-id: pwfugtjb00
await leapwork.step("Switch to tab \"automateNow | The Best FREE Software Online Training Platform\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_vGIFLNT1",
      title: "automateNow | The Best FREE Software Online Training Platform",
      url: "https://automatenow.io/",
      fromTabKey: "tab_f73p13KN",
      toTabKey: "tab_vGIFLNT1",
      switchSequence: 4,
      openedByTabKey: "tab_f73p13KN",
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pw8kzubg00
await leapwork.step("Switch to tab \"flipkart.com\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_r2I57b8t",
      title: "flipkart.com",
      url: "https://www.flipkart.com/",
      fromTabKey: "tab_vGIFLNT1",
      toTabKey: "tab_r2I57b8t",
      switchSequence: 5,
      openedByTabKey: "tab_vGIFLNT1",
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pw72mtdy00
await leapwork.step("Click the ✕ to close the Flipkart login pop-up.", async () => {
    // Click button "✕"
    await page.getByRole('button', { name: '✕' }).click();
}, { action: "click", relativeXpath: ".//body/div[5]/div/span" });

// ai-studio-step-id: pw1yxt8ba0
await leapwork.step("Click the “Search for Products, Brands and More” field on Flipkart.", async () => {
    // Click textbox "Search for Products, Brands and More"
    await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
}, { action: "click", relativeXpath: ".//div[1]/div[1]/form/div/div/input[@name=\"q\"]" });

// ai-studio-step-id: pw1yn0pa90
await leapwork.step(`Fill the product search field with “${lw__searchForProductsBrandsAndMore}”`, async () => {
    // Fill textbox "Search for Products, Brands and More"
    await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill(String(lw__searchForProductsBrandsAndMore));
}, { action: "input", relativeXpath: ".//div[1]/div[1]/form/div/div/input[@name=\"q\"]" });

// ai-studio-step-id: pwsueleq00
await leapwork.step(`Fill the product search field with “${lw__searchForProductsBrandsAndMore2}”`, async () => {
    // Fill textbox "Search for Products, Brands and More"
    await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill(String(lw__searchForProductsBrandsAndMore2));
}, { action: "input", relativeXpath: ".//div[1]/div[1]/form/div/div/input[@name=\"q\"]" });

// ai-studio-step-id: pw1cgvi9l0
await leapwork.step("Press Enter on the Flipkart page", async () => {
    // Press Enter on element
    await page.keyboard.press("Enter");
}, { action: "keydown" });

// ai-studio-step-id: pw8sy2m300
await leapwork.step("Click the Apple iPhone 17 Pro (Deep Blue, 256 GB) product listing", async () => {
    // Click div
    await page.getByRole('link', { name: 'Apple iPhone 17 Pro (Deep Blue, 256 GB) Add to Compare Apple iPhone 17 Pro (' }).click();
}, { action: "click", relativeXpath: ".//div/div/a/div[2]/div[1]/div[1]" });

// ai-studio-step-id: pw1q43y8w0
await leapwork.step("Switch to tab \"flipkart.com/apple-iphone-17-pro-deep-blue-256-gb/p/itm239d0b996d7f0\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_2B7zTLhH",
      title: "flipkart.com/apple-iphone-17-pro-deep-blue-256-gb/p/itm239d0b996d7f0?pid=MOBHFN6YV7GYZHSM&lid=LSTMOBHFN6YV7GYZHSMJ4KB4S&marketplace=FLIPKART&q=iphone+17+pro&store=tyy%2F4io&srno=s_1_1&otracker=AS_QueryStore_OrganicAutoSuggest_1_6_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_6_na_na_na&fm=organic&iid=813f60cf-5ba6-4c2b-8aee-1ae7a5a9313e.MOBHFN6YV7GYZHSM.SEARCH&ppt=loginpage&ppn=Login_phonenumber&ssid=9gt7s5j3ow0000001796626795349&qH=c765de6c3925bba3&ov_redirect=true",
      url: "https://www.flipkart.com/apple-iphone-17-pro-deep-blue-256-gb/p/itm239d0b996d7f0?pid=MOBHFN6YV7GYZHSM&lid=LSTMOBHFN6YV7GYZHSMJ4KB4S&marketplace=FLIPKART&q=iphone+17+pro&store=tyy%2F4io&srno=s_1_1&otracker=AS_QueryStore_OrganicAutoSuggest_1_6_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_6_na_na_na&fm=organic&iid=813f60cf-5ba6-4c2b-8aee-1ae7a5a9313e.MOBHFN6YV7GYZHSM.SEARCH&ppt=loginpage&ppn=Login_phonenumber&ssid=9gt7s5j3ow0000001796626795349&qH=c765de6c3925bba3&ov_redirect=true",
      fromTabKey: "tab_kuxEGSuh",
      toTabKey: "tab_2B7zTLhH",
      switchSequence: 1,
      openedByTabKey: "tab_kuxEGSuh",
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pwl1fedc00
await leapwork.step("Switch to tab \"amazon.in\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_aW2dpsKr",
      title: "Amazon.in",
      url: "https://www.amazon.in/",
      fromTabKey: "tab_2B7zTLhH",
      toTabKey: "tab_aW2dpsKr",
      switchSequence: 2,
      openedByTabKey: "tab_2B7zTLhH",
    });
}, { action: "switch_tab" });

// ai-studio-step-id: pwls2i0b00
await leapwork.step("Click the Continue shopping button on Amazon.in", async () => {
    // Click button "Continue shopping"
    await page.getByRole('button', { name: 'Continue shopping' }).click();
}, { action: "click", relativeXpath: ".//form/div/div/span/span/button", continueOnFailure: true });

// ai-studio-step-id: pw1junme20
await leapwork.step("Click the Amazon.in search box", async () => {
    // Click searchbox "Search Amazon.in"
    await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"twotabsearchtextbox\"]" });

// ai-studio-step-id: pw14eafgx0
await leapwork.step(`Fill the Amazon.in search box with "${lw__search}"`, async () => {
    // Fill searchbox "Search Amazon.in"
    await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill(String(lw__search));
}, { action: "input", relativeXpath: "//*[@id=\"twotabsearchtextbox\"]" });

// ai-studio-step-id: pw1vgdut80
await leapwork.step("Click the “18 pro” suggestion for “iphone 18 pro”", async () => {
    // Click span
    await page.getByRole('button', { name: 'iphone 18 pro', exact: true }).click();
}, { action: "click", relativeXpath: "//*[@id=\"sac-suggestion-row-1-cell-1\"]/div[@aria-label=\"iphone 18 pro\"]/span" });

// ai-studio-step-id: pwv7x5cr00
await leapwork.step("Click the “iPhone 18 Pro (1 TB) - Burgundy” product link on Amazon.in", async () => {
    // Click span
    await page.getByRole('link', { name: 'iPhone 18 Pro (1 TB) - Burgundy', exact: true }).click();
}, { action: "click", relativeXpath: ".//div/div/div[1]/a/h2[@aria-label=\"iPhone 18 Pro (1 TB) - Burgundy\"]/span" });

// ai-studio-step-id: pwa15wvi00
await leapwork.step("Switch to tab \"www.amazon.in/iPhone-18-Pro-TB-ProMotion/dp/B0HJB696TW\"", async () => {
    await leapwork.switchTab({
      tabKey: "tab_gfWlC9BA",
      title: null,
      url: "https://www.amazon.in/iPhone-18-Pro-TB-ProMotion/dp/B0HJB696TW/ref=sr_1_1?crid=3GSAUM9FKYOPW&dib=eyJ2IjoiMSJ9.OsB_n8cCh396Usr3CAeP246EFWgU_BnmbpBsvmkF3vXNDPiymScoqVhf7R8wZDXSJy5G4eh1rVHIzBLEdY7rDvCI9sa7TrcfYwVJmLPRSysfFE5ws55GeiTzH7uAQgpP60nPwWG9YIzB_bJv0Xd5YEizRfLN91Bfuqx0a-n1omthKNGOCtPRwo5inCAlHkMHylY4Oo9JkGWVsNbEn6xp5UxV7PU2fzfs6V8EPaVpdL4.FmevokqBHb2sjhzVI9TuUPa18XF-v1mWjc-P4oiIWfE&dib_tag=se&keywords=iphone+18+pro&qid=1796626853&sprefix=iphone%2Caps%2C160&sr=8-1",
      fromTabKey: "tab_iQPOj1lq",
      toTabKey: "tab_gfWlC9BA",
      switchSequence: 1,
      openedByTabKey: "tab_iQPOj1lq",
    });
}, { action: "switch_tab" });
