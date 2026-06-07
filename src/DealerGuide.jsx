import { useState } from "react";

const phases = [
  {
    id: 1,
    label: "PHASE 1",
    title: "Business Formation",
    color: "#C8A45A",
    icon: "🏛",
    duration: "1–2 weeks",
    jurisdiction: "State of Texas + Collin County",
    steps: [
      {
        num: "1.1",
        title: "Form Your LLC with Texas Secretary of State",
        detail:
          "File a Certificate of Formation online at sos.texas.gov. An LLC protects your personal assets from business liabilities. Choose a name for your dealership — it must be unique in Texas and will appear on all your dealer documents, bond, and insurance. Names must match exactly across every document you submit to TxDMV.",
        cost: "~$300 filing fee",
        action: "File online at: sos.texas.gov",
        tip: null,
      },
      {
        num: "1.2",
        title: "Get a Federal EIN from the IRS",
        detail:
          "Apply for a free Employer Identification Number (EIN) at irs.gov. This is required for your LLC, your TxDMV dealer license, your Texas Sales Tax permit, and your business bank account. The online application takes about 10 minutes and you receive your EIN immediately.",
        cost: "Free",
        action: "Apply at: irs.gov/EIN",
        tip: null,
      },
      {
        num: "1.3",
        title: "Open a Dedicated Business Bank Account",
        detail:
          "Take your LLC Certificate of Formation and EIN to a bank and open a business checking account. Keep all dealership income, expenses, and vehicle purchases completely separate from personal finances. This is essential for proper bookkeeping and is expected if you are ever audited.",
        cost: "Varies by bank",
        action: "Bring LLC docs + EIN to any major bank",
        tip: null,
      },
      {
        num: "1.4",
        title: "File DBA with Collin County Clerk (if needed)",
        detail:
          "If your dealership will operate under a trade name different from your LLC name (e.g., 'North Texas Auto' instead of 'Smith Automotive LLC'), you must file an Assumed Name Certificate (DBA) with the Collin County Clerk's office. This is required before using the trade name publicly.",
        cost: "~$14–$22",
        action: "Collin County Clerk: 2300 Bloomdale Rd, McKinney, TX 75071 | 972-548-4185",
        tip: null,
      },
    ],
  },
  {
    id: 2,
    label: "PHASE 2",
    title: "Finding Your Lot in the Plano Area",
    color: "#5A8FC8",
    icon: "📍",
    duration: "3–8 weeks",
    jurisdiction: "City of Plano + Collin County",
    steps: [
      {
        num: "2.1",
        title: "Understand Plano's Zoning Rules for Used Car Dealers",
        detail:
          "In Plano, used automobile dealers require a Specific Use Permit (SUP) — they are NOT simply permitted by right in any commercial zone. Plano's zoning code lists 'Used Automobile Dealer' as an SUP use, meaning you must apply to the city and receive approval from the Planning & Zoning Commission and City Council before operating. Corridor Commercial (CC) and similar commercial zones along major roads are where approved used car SUPs have historically been granted. Call Plano Planning at 972-941-7151 before signing any lease.",
        cost: "Free research / SUP application fee varies",
        action: "Contact Plano Planning Dept: 972-941-7151 | plano.gov/947/Zoning",
        tip: "⚠️ SUP REQUIRED: Plano takes zoning seriously. Do not sign a lease until you have confirmed the SUP can be obtained for that specific parcel.",
      },
      {
        num: "2.2",
        title: "Identify Target Zones and Corridors",
        detail:
          "Look for properties along Plano's high-traffic commercial corridors where auto dealers have been approved before. Known auto dealer concentrations: US Highway 75 (Central Expressway) corridor, Plano Parkway, Dallas North Tollway frontage roads, and Spring Creek Parkway. Also consider nearby cities with more flexible zoning: Garland (along US-78), Richardson (Belt Line Rd), Allen (US-75), or Frisco (Preston Rd corridor) — each with their own zoning rules but potentially fewer SUP hurdles for used car lots.",
        cost: "Free",
        action: "Search LoopNet, CoStar, or Crexi for auto lots in Collin County",
        tip: "💡 Pro tip: An existing, previously-licensed car lot is your best find. It may already have an approved SUP, saving you months of city process.",
      },
      {
        num: "2.3",
        title: "Verify Zoning Before You Tour Any Property",
        detail:
          "Before visiting a property, look it up on Plano's GIS/zoning map at plano.gov. Note the zoning district (e.g., CC - Corridor Commercial, CE - Commercial Employment, R - Retail). Then call Plano Planning and ask: (1) Is a used car dealer allowed here? (2) Has an SUP been granted here before? (3) What would the SUP application process and timeline look like? Get this in writing if possible.",
        cost: "Free",
        action: "Plano GIS map: plano.gov | Planning: 972-941-7151",
        tip: null,
      },
      {
        num: "2.4",
        title: "TxDMV Physical Location Requirements",
        detail:
          "Regardless of city, your lot must meet ALL TxDMV state requirements: permanent building with connected exterior walls on all sides, minimum 100 sq ft office with working phone (listed under business name), internet access, two desk chairs, display space for at least 5 vehicles (illuminated), a permanently mounted exterior sign with letters at least 6 inches tall, and the location cannot be a residence.",
        cost: "Covered by lease/build-out",
        action: "Review TxDMV Premises Checklist: Form MVD-LF628 at txdmv.gov",
        tip: null,
      },
      {
        num: "2.5",
        title: "Apply for Plano Specific Use Permit (SUP)",
        detail:
          "If the property requires an SUP for a used car dealer (which is almost certain in Plano), here's the process: (1) File a zoning application with Plano's Planning Department, (2) Pay the application fee, (3) Your case is scheduled for a Planning & Zoning Commission public hearing, (4) If approved by P&Z, it goes to City Council for final approval, (5) SUP is issued with specific conditions (hours, inventory limits, screening, etc.). This process typically takes 2–4 months. Budget for it and do NOT sign a long-term lease on a property that doesn't already have an SUP for used cars.",
        cost: "SUP application fees vary — contact Planning Dept",
        action: "File at: Plano Planning Dept, 1520 K Ave, Plano TX 75074",
        tip: "⏱️ Timeline: P&Z and City Council meet monthly. Missing a filing deadline can push your hearing back 4–6 weeks.",
      },
      {
        num: "2.6",
        title: "Negotiate Your Lease",
        detail:
          "Once you have confirmed zoning and your SUP path is clear, negotiate your lease. It MUST cover the full 2-year GDN license period minimum — TxDMV will reject a lease that expires before your license. Include clauses for: dealer signage rights, lot lighting, vehicle display, and an auto dealer use clause. Have a commercial real estate attorney review the lease. Rent in the Plano/Collin County corridor typically runs $3,000–$10,000+/month depending on lot size and location.",
        cost: "$3,000–$10,000+/month",
        action: "Lease must be 2+ years; all addresses must match your GDN bond exactly",
        tip: null,
      },
      {
        num: "2.7",
        title: "Obtain Plano Certificate of Occupancy",
        detail:
          "After signing your lease, apply for a Certificate of Occupancy (CO) with the City of Plano Building Inspections Department. The CO confirms your space is legally approved for your specific business use. For a used car dealership, inspectors will look at the office setup, lighting, lot condition, and compliance with your SUP conditions.",
        cost: "Permit fees vary",
        action: "Plano Building Inspections: 1520 K Ave Suite 140 | 972-941-7140",
        tip: null,
      },
      {
        num: "2.8",
        title: "Install Exterior Sign and Photograph Everything",
        detail:
          "Install your permanently mounted sign. In Plano, signage must comply with the city's sign ordinance AND TxDMV requirements (letters at least 6 inches tall, clearly visible from the street). Once installed, photograph: (1) full exterior of building, (2) close-up of sign, (3) office interior showing desk, chairs, phone, and computer, (4) display lot showing space for 5+ vehicles. These photos are uploaded to your TxDMV license application.",
        cost: "$400–$2,500 for sign",
        action: "Get sign permit from Plano Building Inspections before installing",
        tip: null,
      },
    ],
  },
  {
    id: 3,
    label: "PHASE 3",
    title: "Pre-License Requirements",
    color: "#5AC88F",
    icon: "📋",
    duration: "1–2 weeks",
    jurisdiction: "State of Texas",
    steps: [
      {
        num: "3.1",
        title: "Complete the Required Pre-Licensing Course",
        detail:
          "Texas requires all first-time dealer applicants to complete an approved 6-hour pre-licensing course before applying for a GDN. Enroll at texasdealereducation.com (available in English and Spanish). The course is entirely online and covers Texas dealer law, titling and registration, advertising rules, consumer protection, and the new webDEALER/ePLATE system. You'll receive a completion certificate to upload with your application.",
        cost: "~$100–$200",
        action: "Enroll at: texasdealereducation.com",
        tip: null,
      },
      {
        num: "3.2",
        title: "Obtain Your $50,000 Surety Bond",
        detail:
          "Purchase a Motor Vehicle Dealer Surety Bond in the amount of $50,000 from a licensed surety company. This bond protects consumers if you violate dealer regulations. Your actual premium is typically 1–3% of the $50,000 face value based on your credit score. CRITICAL: The bond must list your business name, EIN, and every business address exactly as they appear on your GDN license application. One address mismatch will trigger rejection.",
        cost: "$300–$1,500/year (based on credit)",
        action: "Use: Bryant Surety Bonds, Surety Bonds Direct, or Lance Surety",
        tip: "⚠️ Bond addresses must match your lease and GDN application addresses exactly — letter for letter.",
      },
      {
        num: "3.3",
        title: "Purchase Garage Liability Insurance",
        detail:
          "Buy Garage Liability Insurance with at least $85,000 Combined Single Limit (CSL) from a licensed Texas insurer. This covers bodily injury and property damage from dealer operations, including test drives. Also strongly consider: Dealer Open Lot (inventory) insurance to cover vehicles on your lot against hail, theft, and damage, and Workers' Compensation if you have employees.",
        cost: "$2,000–$6,000+/year",
        action: "Contact a commercial insurance broker; Progressive Commercial is popular with dealers",
        tip: null,
      },
    ],
  },
  {
    id: 4,
    label: "PHASE 4",
    title: "TxDMV GDN License Application",
    color: "#C85A5A",
    icon: "📄",
    duration: "4–10 weeks (TxDMV processing)",
    jurisdiction: "Texas Department of Motor Vehicles",
    steps: [
      {
        num: "4.1",
        title: "Create Your TxDMV eLicensing Account",
        detail:
          "Go to txdmv.gov/dealers/licensing and create both an Organization Account (for your LLC) and a User Account (for you personally). Select 'Independent Motor Vehicle Dealer' as your license type — this is the standard GDN that allows you to buy, sell, and exchange used cars, trucks, motor homes, and neighborhood electric vehicles in Texas.",
        cost: "Free",
        action: "Register at: txdmv.gov/dealers/licensing/independent-gdn",
        tip: null,
      },
      {
        num: "4.2",
        title: "Gather and Upload All Required Documents",
        detail:
          "Upload ALL of the following in eLicensing — every name and address must match exactly across all docs: (1) LLC Certificate of Formation, (2) IRS EIN confirmation letter, (3) Government-issued photo ID for all owners/managers, (4) Signed $50,000 surety bond, (5) Garage liability insurance certificate, (6) Signed lease covering 2+ years OR deed if you own the property, (7) Pre-licensing course completion certificate, (8) Exterior building and sign photos, (9) Interior office photos, (10) Collin County DBA/Assumed Name Certificate if applicable.",
        cost: "No extra fee",
        action: "Double-check: all names, addresses, and EINs must match perfectly across every document",
        tip: "💡 Build one folder with all documents before starting the application. Reviewers compare every field — one mismatch causes delays.",
      },
      {
        num: "4.3",
        title: "Pay Application Fees",
        detail:
          "GDN license fee: $700 for a 2-year license. Dealer plates: $90 each (order at least 2). Credit card payments are processed directly by TxDMV; checks/money orders go through the Texas Comptroller. NOTE: Payment processing is just Step 1 — your license is not approved until TxDMV completes its full review and location inspection.",
        cost: "$700 license + $90/plate",
        action: "Pay via eLicensing portal; budget for 2–3 dealer plates minimum",
        tip: null,
      },
      {
        num: "4.4",
        title: "TxDMV Location Inspection",
        detail:
          "After your application is submitted and payment processed, TxDMV will schedule a physical inspection of your Plano-area location. An inspector verifies: office setup, signage, lot space, your presence and dealer documents on-site. Be available and ensure the lot is fully set up (sign installed, office furnished, phone active) before the inspection. TxDMV processing times have increased significantly — budget 6–10 weeks for new applications.",
        cost: "Included in license fee",
        action: "Be on-site; have all documents printed and available for inspector",
        tip: "⏱️ TxDMV is experiencing longer processing times. Submit your application as soon as your location is confirmed — don't wait until the last step.",
      },
      {
        num: "4.5",
        title: "Receive GDN License and Dealer Plates",
        detail:
          "Once approved, TxDMV mails your GDN license certificate and Standard Dealer Plates to your Plano business address. Post your license certificate visibly at your place of business — Texas law requires it. Your Standard Dealer Plates are for business use: test drives, moving vehicles to/from auctions, demos, and loaner vehicles. Keep plates secured.",
        cost: "Included",
        action: "Post license at dealership; record all plate numbers in a secure log",
        tip: null,
      },
    ],
  },
  {
    id: 5,
    label: "PHASE 5",
    title: "webDEALER / ePLATE Setup",
    color: "#A05AC8",
    icon: "💻",
    duration: "3–5 days",
    jurisdiction: "TxDMV + Dallas County Tax Office",
    steps: [
      {
        num: "5.1",
        title: "Register for webDEALER (Mandatory as of July 1, 2025)",
        detail:
          "ALL Texas dealers must use the TxDMV webDEALER | ePLATE system to process every title transfer and vehicle registration. Paper temporary tags are completely eliminated. Go to txdmv.gov/dealers/webdealer immediately after receiving your GDN — you cannot legally sell a car without this account active.",
        cost: "Free",
        action: "Register at: txdmv.gov/dealers/webdealer",
        tip: null,
      },
      {
        num: "5.2",
        title: "Choose: Deputy vs. Non-Deputy Account",
        detail:
          "Option A — Non-Deputy webDEALER: No bond or county contract required. You process titles in webDEALER; the county tax office (Collin County) mails the registration sticker to the customer. Simpler to set up. Option B — Deputy webDEALER: Requires a bond and contract with Collin County Tax Assessor-Collector. You can print registration stickers in-house, which customers appreciate. Contact Collin County Tax Office to discuss requirements.",
        cost: "Non-deputy: free | Deputy: requires county bond",
        action: "Collin County Tax Assessor-Collector: 972-547-5020",
        tip: "💡 Most small/new dealers start as non-deputy to avoid the extra county bond, then upgrade to deputy once established.",
      },
      {
        num: "5.3",
        title: "Complete webDEALER Training",
        detail:
          "Complete the mandatory training available 24/7 on demand at txdmv.gov, or attend one of TxDMV's live webinars. Training covers: submitting title applications, processing registrations, managing your metal plate inventory through IMS, issuing plates at point of sale, and using the eTITLE feature for dealer-to-dealer wholesale transfers.",
        cost: "Free",
        action: "Access training at: txdmv.gov/dealers/webdealer/webdealer-101",
        tip: null,
      },
      {
        num: "5.4",
        title: "Receive and Secure Your Metal Plate Inventory",
        detail:
          "TxDMV ships your initial allotment of metal license plates. As of July 1, 2025, these replace all paper tags. Log into the Inventory Management System (IMS) in webDEALER and verify every plate against your allotment. At point of sale, you issue general issue metal plates to buyers, registered in their name through webDEALER. Print and store your 'Internet Down' backup plate assignments in case the system goes offline.",
        cost: "Included with license",
        action: "Store plates in a locked cabinet; track every plate issued in IMS",
        tip: "⚠️ Plates are your responsibility. Lost or improperly issued plates can result in TxDMV penalties.",
      },
    ],
  },
  {
    id: 6,
    label: "PHASE 6",
    title: "Plano & Collin County Compliance",
    color: "#C8875A",
    icon: "🏙",
    duration: "1–3 weeks",
    jurisdiction: "City of Plano + Texas Comptroller + Collin County",
    steps: [
      {
        num: "6.1",
        title: "Certificate of Occupancy & City Permits",
        detail:
          "Plano does not issue a single general 'business license' — your primary city requirement is the Certificate of Occupancy (CO) from Plano Building Inspections. You may also need a sign permit for your dealer sign. Contact Plano Building Inspections at 972-941-7140 (1520 K Ave, Suite 140). If your dealership is in Allen, Frisco, Richardson, or Garland, each has its own building inspection department and requirements.",
        cost: "Permit fees vary by scope of work",
        action: "Plano Building Inspections: 972-941-7140 | plano.gov/256/Commercial-Permits",
        tip: null,
      },
      {
        num: "6.2",
        title: "Texas Sales and Use Tax Permit",
        detail:
          "Register for a Texas Sales & Use Tax Permit through the Texas Comptroller at comptroller.texas.gov/taxes/permit. This is free and required before your first sale. Note: Motor Vehicle Sales Tax (6.25%) is collected at the time of title transfer through webDEALER/the county — NOT on your regular sales tax return. You still need the permit for taxable accessories, warranties, etc.",
        cost: "Free",
        action: "Register at: comptroller.texas.gov/taxes/permit",
        tip: null,
      },
      {
        num: "6.3",
        title: "Motor Vehicle Inventory Tax (MVIT) — Collin County",
        detail:
          "Texas dealers pay an annual Motor Vehicle Inventory Tax based on your total annual inventory value. You must file a monthly rendition (Form 50-244) with the Collin County Appraisal District, declaring the previous month's vehicle inventory. The tax is then billed annually by the Collin County Tax Assessor-Collector. Register with Collin CAD before your first sale.",
        cost: "Tax based on inventory value (~$0.002 per $1 of inventory)",
        action: "Collin Central Appraisal District: 250 Eldorado Pkwy, McKinney | 469-742-9200",
        tip: null,
      },
      {
        num: "6.4",
        title: "Join TIADA (Texas Independent Automobile Dealers Assoc.)",
        detail:
          "Strongly recommended for new dealers. TIADA membership provides: dealer compliance training, legal guidance from automotive attorneys, access to approved dealer forms (purchase orders, buyers' guides, etc.), dealer software directory, and a network of experienced dealers in the DFW area. You can join before you even receive your GDN. Annual membership fees are modest compared to the value of avoiding compliance mistakes.",
        cost: "~$300–$500/year",
        action: "Join at: txiada.org | Also consider attending local DFW dealer meetups",
        tip: "💡 TIADA provides Texas-compliant buyer's guides and purchase order forms. Using the correct forms protects you legally on every sale.",
      },
    ],
  },
];

const totalSteps = phases.reduce((acc, p) => acc + p.steps.length, 0);

export default function DealerGuide() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedStep, setExpandedStep] = useState(null);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const phase = phases[activePhase];

  const toggleStep = (key) => setExpandedStep(expandedStep === key ? null : key);

  const toggleComplete = (key, e) => {
    e.stopPropagation();
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const totalCompleted = completedSteps.size;
  const progressPct = Math.round((totalCompleted / totalSteps) * 100);

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#0C0E14", minHeight: "100vh", color: "#E4E8F0" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0A0E1A 0%, #0C0E14 100%)",
        borderBottom: "1px solid #1A2030",
        padding: "28px 20px 20px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 10, letterSpacing: 5, color: "#5A8FC8", marginBottom: 8, textTransform: "uppercase" }}>
          Plano, Texas · Collin County · TxDMV
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 4px", color: "#EEF2FA", letterSpacing: 0.5 }}>
          Used Car Dealership Guide
        </h1>
        <p style={{ fontSize: 12, color: "#6A7A9A", margin: "0 0 18px", letterSpacing: 1 }}>
          PLANO-AREA STEP-BY-STEP LICENSING ROADMAP
        </p>

        {/* Progress */}
        <div style={{ maxWidth: 380, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6A7A9A", marginBottom: 5 }}>
            <span>{totalCompleted} of {totalSteps} steps completed</span>
            <span style={{ color: "#5A8FC8", fontWeight: 700 }}>{progressPct}%</span>
          </div>
          <div style={{ height: 4, background: "#1A2030", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${progressPct}%`,
              background: "linear-gradient(90deg, #3A6FA8, #5AB8E8)",
              borderRadius: 2,
              transition: "width 0.4s ease",
            }} />
          </div>
        </div>
      </div>

      {/* Phase Tabs */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        borderBottom: "1px solid #1A2030",
        background: "#0E1018",
        scrollbarWidth: "none",
      }}>
        {phases.map((p, i) => {
          const keys = p.steps.map((s) => `${p.id}-${s.num}`);
          const done = keys.filter((k) => completedSteps.has(k)).length;
          const isActive = i === activePhase;
          return (
            <button key={p.id} onClick={() => { setActivePhase(i); setExpandedStep(null); }}
              style={{
                flex: "0 0 auto", padding: "12px 16px", background: "none", border: "none",
                borderBottom: isActive ? `2px solid ${p.color}` : "2px solid transparent",
                cursor: "pointer", textAlign: "center", transition: "all 0.2s", minWidth: 88,
              }}>
              <div style={{ fontSize: 16, marginBottom: 2 }}>{p.icon}</div>
              <div style={{ fontSize: 9, letterSpacing: 2, color: isActive ? p.color : "#3A4A60", textTransform: "uppercase", marginBottom: 2 }}>
                {p.label}
              </div>
              <div style={{ fontSize: 10, color: isActive ? "#BCC8E0" : "#3A4A60" }}>
                {done}/{p.steps.length}
              </div>
            </button>
          );
        })}
      </div>

      {/* Phase Header */}
      <div style={{ padding: "18px 18px 10px", borderBottom: "1px solid #1A2030", background: "#0D0F18" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
          <span style={{ fontSize: 10, letterSpacing: 3, color: phase.color, textTransform: "uppercase", fontFamily: "monospace" }}>
            {phase.label}
          </span>
          <h3 style={{ margin: 0, fontSize: 18, color: "#EEF2FA", fontWeight: 700 }}>{phase.title}</h3>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: "#4A5A7A" }}>⏱ {phase.duration}</span>
          <span style={{ fontSize: 11, color: "#4A5A7A" }}>🏛 {phase.jurisdiction}</span>
        </div>
      </div>

      {/* Steps */}
      <div style={{ padding: "10px 14px 40px" }}>
        {phase.steps.map((step) => {
          const key = `${phase.id}-${step.num}`;
          const isOpen = expandedStep === key;
          const isDone = completedSteps.has(key);

          return (
            <div key={key} onClick={() => toggleStep(key)}
              style={{
                marginBottom: 8,
                background: isDone ? "#0A140A" : "#111420",
                border: `1px solid ${isDone ? "#1E4A1E" : isOpen ? phase.color + "66" : "#1A2030"}`,
                borderRadius: 8,
                cursor: "pointer",
                transition: "all 0.2s",
                overflow: "hidden",
              }}>
              {/* Step Header */}
              <div style={{ display: "flex", alignItems: "flex-start", padding: "13px 14px", gap: 10 }}>
                <div onClick={(e) => toggleComplete(key, e)}
                  style={{
                    width: 20, height: 20, borderRadius: 4, flexShrink: 0, marginTop: 2,
                    border: `2px solid ${isDone ? "#3A8A3A" : "#2A3A50"}`,
                    background: isDone ? "#3A8A3A" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, color: "#fff", cursor: "pointer", transition: "all 0.2s",
                  }}>
                  {isDone ? "✓" : ""}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 9, color: phase.color, fontFamily: "monospace", letterSpacing: 1 }}>
                      {step.num}
                    </span>
                    <span style={{
                      fontSize: 13, fontWeight: 600, lineHeight: 1.3,
                      color: isDone ? "#4A8A4A" : "#D8E4F4",
                      textDecoration: isDone ? "line-through" : "none",
                    }}>
                      {step.title}
                    </span>
                  </div>
                  {!isOpen && (
                    <div style={{ fontSize: 11, color: "#3A5A7A", marginTop: 3 }}>
                      💰 {step.cost}
                    </div>
                  )}
                </div>
                <span style={{ fontSize: 11, color: "#2A3A50", flexShrink: 0, marginTop: 3 }}>
                  {isOpen ? "▲" : "▼"}
                </span>
              </div>

              {/* Expanded */}
              {isOpen && (
                <div style={{ padding: "2px 14px 14px 44px", borderTop: "1px solid #1A2030" }}>
                  <p style={{ fontSize: 13, lineHeight: 1.75, color: "#A8B8D0", margin: "12px 0 10px" }}>
                    {step.detail}
                  </p>
                  {step.tip && (
                    <div style={{
                      fontSize: 12, color: "#C8A45A", background: "#1A1408",
                      border: "1px solid #3A2A10", borderRadius: 6,
                      padding: "8px 12px", marginBottom: 10, lineHeight: 1.6,
                    }}>
                      {step.tip}
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                    <div style={{
                      fontSize: 11, color: "#C8A45A", background: "#141008",
                      border: "1px solid #2A2010", borderRadius: 4, padding: "5px 10px",
                    }}>
                      💰 {step.cost}
                    </div>
                    <div style={{
                      fontSize: 11, color: "#5AB8C8", background: "#081418",
                      border: "1px solid #0A2A38", borderRadius: 4, padding: "5px 10px",
                    }}>
                      → {step.action}
                    </div>
                  </div>
                  <button onClick={(e) => toggleComplete(key, e)}
                    style={{
                      padding: "7px 14px",
                      background: isDone ? "#0A180A" : phase.color,
                      color: isDone ? "#3A8A3A" : "#0C0E14",
                      border: isDone ? "1px solid #1E4A1E" : "none",
                      borderRadius: 4, fontSize: 10, fontWeight: 700,
                      letterSpacing: 1.5, cursor: "pointer", textTransform: "uppercase",
                    }}>
                    {isDone ? "✓ Completed — Undo" : "Mark Complete"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer bar */}
      <div style={{
        position: "sticky", bottom: 0, background: "#0C0E14",
        borderTop: "1px solid #1A2030", padding: "10px 18px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontSize: 11, color: "#3A4A60" }}>
          {phases.length} phases · {totalSteps} total steps · Plano, TX
        </span>
        <span style={{ fontSize: 11, color: "#5A8FC8", fontWeight: 700 }}>
          {progressPct}% complete
        </span>
      </div>
    </div>
  );
}
