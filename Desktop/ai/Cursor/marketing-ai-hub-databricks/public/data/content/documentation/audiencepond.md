# **🪷 Audience Pond User Guide**

## **Overview**

**Audience Pond** is an internal, client-only web application that lets Square's Marketing and Lifecycle teams visually build segmented merchant audiences using a **drag-and-drop interface**. It produces **clean, Snowflake-compatible SQL** queries that are exportable and ingestible by **AudienceGen**—no backend or SQL knowledge required.

---

## **Key Capabilities**

* Drag-and-drop interface to build audience segments

* Visual grouping of conditions with AND/OR logic

* Support for multi-select, boolean, and date fields

* Real-time SQL generation and preview

* Copy-to-clipboard and link-out to AudienceGen

---

## **Who Should Use It**

| Persona | Role | Primary Goal |
| ----- | ----- | ----- |
| Lifecycle Marketer | Campaign planner | Build and launch custom audiences quickly |
| Data Analyst | SQL-proficient reviewer | Validate or adapt exportable queries |
| Growth Engineer | Integration enabler | Pass queries into downstream campaign systems (e.g., AudienceGen) |

---

## **Using Audience Pond**

### **Step 1: Add Fields**

* Drag fields from the **Field Palette** into the **Conditions Panel**.

* Each dropped field becomes a **Condition Card** inside a **Group Card**.

### **Step 2: Configure Conditions**

* Choose your condition type:

  * **Date**: Select a range using calendar inputs.

  * **Boolean**: Pick Yes/No (internally maps to 1/0).

  * **Multi-select**: Choose from defined values using a dropdown.

### **Step 3: Combine Groups**

* Add multiple condition groups using the **➕ Add Group** button.

* Each group supports **AND/OR logic toggles**.

### **Step 4: Generate SQL**

* Click **Generate SQL**.

* Output appears in both a \<div\> for preview and \<textarea\> for easy copying.

### **Step 5: Export or Continue**

* Click **Copy SQL** to save the query.

* Use the **"Swim over to AudienceGen"** CTA to move into campaign workflows with the query pre-filled.

---

## **Tips & Behavior Notes**

* Groups maintain a visible height even when empty—drop zones are always accessible.

* Fields that require JOINs (e.g., merchant dimensions) are handled automatically in SQL generation.

* Drag-and-drop is powered by Sortable.js; dropdowns by Choices.js.

---

## **Known Limitations**

* No support for **persistent storage** or **nested subgroups** in v2.

* No real-time audience size or collaboration.

* Fully **client-side**—no backend or user authentication. 