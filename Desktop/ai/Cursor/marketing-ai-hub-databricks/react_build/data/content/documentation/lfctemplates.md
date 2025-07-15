# **LFC Templates: User Guide**

## **📌 Overview**

**LFC Templates** is a lightweight internal web application that allows users to **preview and QA Iterable email and in-app templates** by entering a **Template ID** or **Campaign ID**. It renders content with correct styles, reveals metadata, and provides direct links to Iterable and Looker for campaign performance insights.

---

## **🎯 Key Features**

### **1\. Template Preview**

* Supports both **Email** and **In-App** formats.

* Dynamically renders styles based on the in-app message\_format (e.g., banner, dialog, tile).

* Accurately simulates real delivery behavior for QA.

  ### **2\. Campaign ID Lookup**

* Enter a Campaign ID to auto-populate the corresponding Template ID.

* Pulls from a connected Google Sheet.

  ### **3\. Metadata Display**

* Displays and links:

  * Template ID and Campaign ID (clickable to open in Iterable)

  * Creator, Subject, Preheader, Sender

  * “View performance in Looker” (if a Campaign ID is present)

  ---

  ## **✅ Access Requirements**

| Requirement | Details |
| ----- | ----- |
| App Host | Google Apps Script web app |
| Authentication | Must be deployed as “Execute as me” |
| API Keys Required | ITERABLE\_API\_KEY (required) OPENAI\_API\_KEY (optional) |
| Connected Sheet | Campaign-to-template mapping (editable in lookupTemplateIdFromCampaign()) |

  ---

  ## **🚀 How to Use**

  ### **Step 1: Launch the App**

* Open the deployed web app in your browser.

  ### **Step 2: Preview a Template**

* Enter either a **Template ID** or a **Campaign ID**.

* If Campaign ID is entered, the app looks up the corresponding Template ID.

  ### **Step 3: Review the Template**

* The preview displays the template with full in-app styling logic.

* Metadata appears in the sidebar.

* Quick links to Iterable and Looker open in new tabs.

  ---

  ## **⚙️ Setup Instructions (for Admins)**

1. **Copy the Google Apps Script project**.

2. Paste in Code.gs and index.html.

3. Set Script Properties:

   * ITERABLE\_API\_KEY (required)

   * OPENAI\_API\_KEY (optional)

4. Connect a Google Sheet to the lookupTemplateIdFromCampaign() function.

5. Deploy the app as a Web App:

   * Choose “Execute as me”

   * Set access to “Anyone”

   ---

   ## **💡 Notes**

* Supports all known in-app message\_format values, including: billboard, dialog, standard notification, banner, etc.

* Campaigns with template IDs using {{...}} placeholders are filtered out.

* Looker links are hidden if no Campaign ID is available.

* 

