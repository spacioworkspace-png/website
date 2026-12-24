# Save every website enquiry to Notion

Each contact, plan and tour form adds a row to a Notion table, with a Status column to follow it:
New, Replied, Tour booked, Toured, Joined or Lost. Until this is set up, the forms still open WhatsApp, and the page
tells the visitor to press send there.

You need to be an owner of the Notion workspace. Menu names can change slightly between Notion versions.

## 1. The table

It is already in your Notion as **Website enquiries**, private to you. Share it with your team when you are ready.

You can add your own columns or reorder them. Keep the existing column names as they are. If one is renamed or
removed, the enquiry is still saved and that detail is written inside the row's page.

## 2. Create the connection

1. Open https://app.notion.com/developers/connections and choose **Internal connections**, then **Create a new connection**.
2. Name it `Spacio website` and choose your workspace.
3. Allow it to **read content** and **insert content**. It needs nothing else.
4. Open the **Configuration** tab and copy the API token.

Treat the token like a password. Do not send it in chat or email, or put it in the code.

## 3. Let the connection use the table

1. Open **Website enquiries** in Notion and choose the **•••** menu at the top right.
2. Choose **Add connections** (or **Connections**) and pick `Spacio website`.
3. In the same menu, choose **Copy link**.

If you skip this step, Notion refuses every enquiry.

## 4. Add both to Vercel

1. In Vercel, open the website project, then **Settings > Environment Variables**.
2. Add these for Production:
   - `NOTION_TOKEN`: the API token from step 2
   - `NOTION_DATABASE`: the table link from step 3
3. Open **Deployments** and redeploy the latest one.

## 5. Test it

Send an enquiry from the contact page. A row should appear within a few seconds, and the page should say
"We have your enquiry". If it says "One more step" instead, check step 3 first.

## Alerts for new enquiries

Notion does not alert you by itself when the website adds a row. On a paid Notion plan, open the table's
automations (the lightning icon) and create one: **when a page is added, send a notification to** you.
The free plan only allows Slack alerts. Without either, check the table daily.

If Notion is set up, it is used instead of the Google Sheet.
