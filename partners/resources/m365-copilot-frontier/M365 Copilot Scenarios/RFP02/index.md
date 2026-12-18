# RFP 02 — Orals and demo-script preparation

| Section | Details |
|---|---|
| Persona | Pre-sales Solution Architect (lead) · Functional Consultant · Bid Manager |
| Category | Pre-sales › RFP · **Phase:** Pre-sales · **Products:** D365 Sales, Customer Service · **Step tags:** Research · Create |
| Mode | Cowork + Skill (Orals Prep) |
| Goal | Prepare the shortlist presentation and a scripted D365 demo that maps directly to the customer's top scored requirements. |
| Output | A presentation deck, a scene-by-scene demo script, a demo-data checklist and a Q&A rehearsal sheet. |
| Workflow | Research -> Analyse – evaluation criteria and weighting<br>Create -> Recall – discovery notes, emails and meeting transcripts<br>Create -> Storyboard – demo scenes mapped to requirements<br>Create -> Build – orals deck and demo script<br>Create -> Schedule – rehearsal with the pursuit team |
| Data sources | M365 Data, Meeting transcripts, Dynamics 365 demo tenant |
| Why Copilot | Evaluation criteria sit in the RFP, customer pain points in discovery notes and emails, and demo assets with the pre-sales team. Cowork combines: scoring-criteria analysis, storyboarding and deck creation in one run. |
| Business value | Orals deck and demo-script prep: 30–50% less effort<br>Demo scenes mapped to scored criteria: Up to 100% traceability<br>Rehearsal readiness: 1–2 extra rehearsal cycles<br>Shortlist-to-win conversion: Improved (track) |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'Orals Prep'.

~~~text
We are shortlisted for [Customer Name]. Orals are on [Date].
- Read the evaluation criteria in [RFP Folder] and our discovery notes and emails from the last [4 weeks].
- Build a 12-slide orals deck: their challenges, our approach, D365 solution overview, delivery plan, team and references.
- Write a demo script for [D365 Sales + Customer Service] scene by scene: persona, business story, clicks to show, and the requirement IDs each scene proves.
- List the demo data we need to load and the 15 toughest questions we may get, with suggested answers.
- Book a 60-minute rehearsal with [Pursuit Team] before the orals date.
- Visuals: include an architecture overview slide, a demo storyboard flow (scene by scene) and a delivery timeline – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Orals Prep] so the practice can reuse it.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/rfp-02-orals-demo-script.md>

~~~text
First download and add this skill, then use the skill:
skill/rfp-02-orals-demo-script.md

We are shortlisted for [Customer Name]. Orals are on [Date].
- Read the evaluation criteria in [RFP Folder] and our discovery notes and emails from the last [4 weeks].
- Build a 12-slide orals deck: their challenges, our approach, D365 solution overview, delivery plan, team and references.
- Write a demo script for [D365 Sales + Customer Service] scene by scene: persona, business story, clicks to show, and the requirement IDs each scene proves.
- List the demo data we need to load and the 15 toughest questions we may get, with suggested answers.
- Book a 60-minute rehearsal with [Pursuit Team] before the orals date.
- Visuals: include an architecture overview slide, a demo storyboard flow (scene by scene) and a delivery timeline – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Orals Prep] so the practice can reuse it.

Use skill named Orals Prep.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'Orals Prep'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/rfp-02-orals-demo-script-skill.zip>
- Skill source: <skill/rfp-02-orals-demo-script.md>

**Test pack contents:** [shared test pack](../shared/test-pack/)