# M365 01 — M365 Copilot readiness and adoption plan

| Section | Details |
|---|---|
| Persona | Change & Adoption Lead (lead) · Modern Work Consultant |
| Category | Build & POC › M365 Copilot · **Phase:** Post-sales · **Products:** M365 Copilot · **Step tags:** Create · Research · Schedule |
| Mode | Cowork + Skill (Copilot Readiness) |
| Goal | Help the customer move from M365 Copilot pilot to scale with a readiness assessment, governance plan and persona-based adoption programme. |
| Output | A readiness assessment, an oversharing and governance action list, persona prompt libraries and an adoption plan with success measures. |
| Workflow | Create -> Assess – readiness across six areas<br>Create -> Govern – data and access actions<br>Research -> Enable – persona prompt libraries<br>Create -> Plan – 90-day adoption programme<br>Schedule -> Track – weekly progress update |
| Data sources | M365 Data, Tenant and usage reports, SharePoint |
| Why Copilot | Readiness signals sit in tenant reports, SharePoint permissions reviews, licence data, survey results and workshop notes. Cowork combines: assessment against a checklist, persona content creation and a scheduled adoption cadence. |
| Business value | Readiness assessment effort: 40–50% faster<br>Governance actions identified: Before broad rollout<br>Persona prompt libraries: Days, not weeks<br>Active Copilot usage at 90 days: Higher (track) |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'Copilot Readiness'.

~~~text
For [Customer Name], use the assessment data in [Readiness Folder] and our workshop notes.
- Score readiness across licensing, identity, data governance, SharePoint oversharing, Teams and change management.
- List governance actions (sensitivity labels, site access reviews, restricted content discovery) with owners.
- Create prompt libraries for [3 personas] with Cowork scenarios.
- Build a 90-day adoption plan with champions, training and success measures, and a weekly progress email I can review.
- Visuals: include a readiness heatmap, a governance roadmap and an adoption curve chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Copilot Readiness] so the practice can reuse it.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/m365-01-copilot-readiness.md>

~~~text
First download and add this skill, then use the skill:
skill/m365-01-copilot-readiness.md

For [Customer Name], use the assessment data in [Readiness Folder] and our workshop notes.
- Score readiness across licensing, identity, data governance, SharePoint oversharing, Teams and change management.
- List governance actions (sensitivity labels, site access reviews, restricted content discovery) with owners.
- Create prompt libraries for [3 personas] with Cowork scenarios.
- Build a 90-day adoption plan with champions, training and success measures, and a weekly progress email I can review.
- Visuals: include a readiness heatmap, a governance roadmap and an adoption curve chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Copilot Readiness] so the practice can reuse it.

Use skill named Copilot Readiness.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'Copilot Readiness'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/m365-01-copilot-readiness-skill.zip>
- Skill source: <skill/m365-01-copilot-readiness.md>

**Test pack contents:** [shared test pack](../shared/test-pack/)