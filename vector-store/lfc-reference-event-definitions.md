---
Title: Square Event Definitions
Audience: Lifecycle Marketing Team, PMMs, Data Science Teams
Author: Square Lifecycle Marketing Team
Source: Square Event Definitions Reference
Doc Slug: square-event-definitions
Doc ID: square-event-definitions_2025-01-01
Status: final
Version: v1.0
Last Updated: 2025-01-01
Tags: events, definitions, conversion, adoption
Theme: lifecycle
---

## Table of Contents
1. **square-event-definitions://top-of-funnel-conversion**  
   Definition and significance of Identity Verification completion milestone.

2. **square-event-definitions://bottom-of-funnel-conversion**  
   Definition and significance of first payment processing or SaaS subscription.

3. **square-event-definitions://adoption-milestone**  
   Post-BoF milestone differentiating trialists from long-term adopters.

## Top-of-Funnel Conversion {#square-event-definitions--top-of-funnel-conversion}

### Summary
- Represents merchant completion of Identity Verification (IDV) process
- Required gateway before accessing any Square product functionality

### Content
- **Overview:** Represents the moment a merchant successfully completes Identity Verification (IDV).
- **Significance:** IDV is required before a merchant can process payments or use any Square product, making it a key indicator of initial commitment.

## Bottom-of-Funnel Conversion {#square-event-definitions--bottom-of-funnel-conversion}

### Summary
- Represents active engagement through first payment processing or SaaS subscription payment
- Indicates transition from interest to active product usage

### Content
- **Overview:** Represents the moment a merchant actively engages with a Square product by either:
  - Processing their first payment with a Square payment product
  - Completing payment for a subscription to a Square SaaS product (e.g., Square Online, Square Appointments, Square for Retail, Square for Restaurants)
- **Significance:** Indicates a merchant's transition from interest to active product usage.

## Adoption Milestone {#square-event-definitions--adoption-milestone}

### Summary
- Post-BoF milestone differentiating short-term trialists from long-term adopters
- Defined by transaction count, GPV thresholds, or core feature usage depending on product type

### Content
- **Overview:** Captures a post-Bottom-of-Funnel (BoF) milestone that differentiates short-term trialists from long-term adopters. Traditional ToF and BoF milestones do not indicate a seller's commitment to continued usage, and analysis has shown that some sellers engage initially but become inactive shortly after. Adoption milestones help measure deeper engagement and likelihood of retention.

- **Key Criteria:**
  - **For Processing Products:** Adoption is defined by either:
    - Completing **5 transactions** or
    - Reaching **$500 in Gross Processing Volume (GPV)**
    - Each product is assigned the more suitable milestone based on data analysis of BoF conversion rates and median time to reach this threshold
  
  - **For SaaS Products:** Adoption is typically defined as the **third use of a core feature**
    - Product teams determine the most meaningful core feature for adoption
    - Examples:
      - **Square Loyalty:** 3 customer visits using the Loyalty program
      - **Square Kitchen Display:** Completion of 3 tickets
  
  - **For Hybrid Products (Processing + SaaS):** Some products have both processing and SaaS adoption milestones. These can be analyzed together or separately, depending on business objectives

- **Significance:** A well-defined adoption milestone serves as a strong predictor of long-term retention and sustained product use.