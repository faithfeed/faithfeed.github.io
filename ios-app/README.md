# Faith Feed iPhone app

This folder turns the Faith Feed website into the iPhone app. The website files in the folder above are copied in at build time, so any change to the site goes into the next app build automatically.

The app is built and uploaded to Apple by GitHub (Actions tab, "Build iPhone app"). No Mac is needed.

## One-time setup

1. **Apple Team ID:** CY5H7ZU6KM (already written into the build, nothing to do).
2. **App Store Connect API key:** appstoreconnect.apple.com > Users and Access > Integrations > App Store Connect API > Team Keys > "+". Give it **Admin** access (needed so GitHub can create the signing certificate). Download the .p8 file (Apple only lets you download it once). Note the Key ID and the Issuer ID shown above the list.
3. **GitHub secrets:** github.com/faithfeed/faithfeed.github.io > Settings > Secrets and variables > Actions > New repository secret. Add one (the Key ID KR65D74JFP and Issuer ID are already written into the build):
   - `ASC_KEY_P8` (open the .p8 file in a text editor and paste everything, including the BEGIN and END lines)
4. **App record:** App Store Connect > Apps > "+" > New App. Platform iOS, name "Faith Feed - Bible Scroll", language English (U.S.), bundle ID `com.faithfeed.app` (if it isn't in the list yet, run the build once first and it will be registered), SKU `faithfeed`.

## Building

Actions tab > "Build iPhone app" > Run workflow. It takes about 15 to 25 minutes. The build then appears under TestFlight in App Store Connect.

## Tips (in-app purchases)

Create these as **Consumable** in-app purchases in App Store Connect (app page > Monetization > In-App Purchases). The Product IDs must match exactly:

faithfeed.tip.1, faithfeed.tip.3, faithfeed.tip.5, faithfeed.tip.10, faithfeed.tip.20, faithfeed.tip.30, faithfeed.tip.40, faithfeed.tip.50, faithfeed.tip.100, faithfeed.tip.500, faithfeed.tip.1000

Tips only work after the Paid Apps Agreement, banking and tax forms are done (Business section of App Store Connect).
