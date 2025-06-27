# **🧪 Development Environment Setup Guide**

## **1\. Prerequisites**

* **Node.js:** v18+

* **Yarn:** v1.22+

* **Ruby:** 3.2+

* **Rails:** 7.1 (API mode)

* **PostgreSQL:** v14+

## **2\. Frontend Setup**

```shell
git clone https://github.com/square/ai-hub-frontend.git
cd ai-hub-frontend
yarn install
yarn dev
```

**Dev server:** [http://localhost:3000](http://localhost:3000/)

## **3\. Backend Setup**

```shell
git clone https://github.com/square/ai-hub-backend.git
cd ai-hub-backend
bundle install
cp .env.example .env
rails db:setup
rails s
```

**API server:** [http://localhost:3001](http://localhost:3001/)

## **4\. Environment Variables**

```
FRONTEND:
  NEXT_PUBLIC_API_URL=http://localhost:3001

BACKEND:
  DATABASE_URL=postgres://localhost/ai_hub
  CMS_API_KEY=...
  SSO_CLIENT_ID=...
  SSO_SECRET=...
```

## **5\. CMS & Mock Data**

* Use `mock-cms.json` to simulate Contentful/Sanity if no access

* Seed script: `rails db:seed:mock`

---

