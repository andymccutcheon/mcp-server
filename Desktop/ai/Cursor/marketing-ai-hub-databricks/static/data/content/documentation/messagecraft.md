## **🧠 MessageCraft AI**

📎 \[go/messagecraftfaq\]

---

### **📌 TL;DR**

**What is it?**  
MessageCraft is an internal AI-powered writing assistant that turns rough notes, thoughts, or updates into polished, channel-appropriate communications — like Slack messages, professional emails, or Google Docs.

**What does it do?**  
You paste unstructured content, select tone, audience, and output format(s), and click “Process.” MessageCraft returns styled, on-tone, ready-to-share outputs with optional emoji flair.

**Why should I care?**  
You save time, sharpen your message, and scale the quality of team communication — whether updating partners, summarizing retros, or briefing execs.

---

### **🧱 Product Overview**

**🏷 Name:** MessageCraft  
 **🎯 Purpose:**  
 Empower marketers and cross-functional teams to turn raw ideas into structured, clear, and format-optimized content — with minimal effort and maximum polish.

---

### **✨ Key Features**

* **Specialized output formats**: Slack, Email, and Google Doc options — each powered by a dedicated assistant trained for that channel.

* **Tone customization**: Choose from Casual, Professional, or Executive styles.

* **Audience alignment**: Tailor messaging for Internal, Cross-functional, or External recipients.

* **Emoji-o-meter**: Adjustable slider controls emoji intensity from None to 🤪 Max.

* **Custom Mode**: Power users can enable a toggle to append additional instructions (e.g., "use British spelling" or "include a bulleted list").

* **One-click transformation**: Paste → Configure → Process → Done.

* **Copy-to-clipboard**: Each format includes instant copy buttons for fast reuse.

* **Structured summaries** *(in development)*: Future versions will include auto-generated overviews and highlights.

* **Suggestion Box**: Feedback form built into the UI for users to submit ideas, stored in a centralized Sheet.

---

### **🧑‍💻 How It Works**

1. **Paste raw input**

2. **Select format(s)** (Slack, Email, Doc)

3. **Choose tone and audience**

4. *(Optional)* Adjust emoji intensity

5. *(Optional)* Enable and customize "Custom Mode"

6. **Click “Process Content”**

7. **Review and copy channel-specific output**

---

### **🎨 UX Design Principles**

* **Minimal cognitive load**: Focus on the message, not formatting

* **Tactile UI**: Toggle switches, sliders, and animations add delight

* **Responsive layout**: Desktop-optimized, but mobile-friendly

* **Fast feedback**: Loading states, disabled buttons, and toast messages create a responsive feel

---

### **🛠️ Technical Architecture**

* **Frontend**: Google Apps Script \+ HTML/CSS \+ Vanilla JS (no frameworks)

* **Backend**: Google Apps Script \+ OpenAI Assistants v2 API

* **Assistant Logic**: Each format uses a dedicated assistant ID and a tailored instruction string

* **Deployment**: Internal-only via Apps Script Web App

* **Suggestion Box**: Submits data to a connected Google Sheet

* **API Key**: Stored securely in ScriptProperties and never exposed to client

---

### **📈 Use Cases**

* Cross-functional updates turned into Slack messages

* Strategy drafts rewritten as clean Google Docs

* Project recaps emailed to internal stakeholders

* Launch retros formatted into channel-ready summaries

* Style experimentation (e.g., emoji-heavy casual Slack vs. exec-brief Email)

---

### **🔐 Security & Data Handling**

* **Scoped access**: Only accessible via Square Workspace accounts

* **No persistent storage**: Input and output are ephemeral

* **API security**: Key never leaves backend; handled via Apps Script

---

### **🚧 Future Considerations**

* Editable output previews (pre-copy)

* Summary \+ key point generation from all formats

* Output length control (short / medium / long)

* Feedback loop on tone accuracy

* Assistant fine-tuning based on internal usage data

