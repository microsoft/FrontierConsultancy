# SA 01 — Discovery-to-solution blueprint

| Section | Details |
|---|---|
| Persona | Solution Architect (lead) · Technical / Integration Architect |
| Category | Solution Architecture · **Phase:** Pre-sales · **Products:** D365 (all), M365 Copilot · **Step tags:** Create · Research · Schedule |
| Mode | Cowork + Skill (Solution Blueprint) |
| Goal | Convert discovery workshops into a solution architecture document for D365 and M365, with integrations, data, security and licensing considerations. |
| Output | A solution design document in Word, an architecture diagram slide, an integration inventory and an open-decisions log. |
| Workflow | Create -> Synthesise – workshop transcripts and notes<br>Research -> Map – capabilities to D365, Power Platform and M365<br>Create -> Design – integrations, data and security<br>Create -> Produce – blueprint, inventory and architecture slide<br>Schedule -> Track – open decisions and assumptions |
| Data sources | M365 Data, Meeting transcripts, Microsoft Learn |
| Why Copilot | Architecture inputs are spread across workshop transcripts, whiteboard photos, process maps, the customer's IT landscape and Microsoft Learn guidance. Cowork combines: transcript synthesis, reference-architecture alignment and multi-file output. |
| Business value | Discovery-to-blueprint cycle: 30–40% shorter<br>Architect hours on documentation: −40–50%<br>Integration inventory completeness: Fewer late surprises<br>Design sign-off: 1–2 weeks earlier |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'Solution Blueprint'.

~~~text
Use the transcripts and notes from the [Customer Name] discovery workshops held [Date range] and the documents in [Discovery Folder].
- Write a solution blueprint covering: business capabilities, D365 apps and modules in scope, Power Platform extensions, M365 and Teams collaboration, integrations, data migration, security roles and environment strategy.
- Build an integration inventory in Excel: source, target, direction, frequency, pattern (Dataverse / Logic Apps / Azure Integration Services) and complexity.
- Create an architecture slide showing the target landscape as labelled boxes and arrows.
- List open decisions and assumptions, each with an owner and due date.
- Visuals: include a target architecture diagram, an integration flow diagram, a data migration flow and an environment / ALM diagram – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Solution Blueprint] so the practice can reuse it.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/sa-01-solution-blueprint.md>

~~~text
First download and add this skill, then use the skill:
skill/sa-01-solution-blueprint.md

Use the transcripts and notes from the [Customer Name] discovery workshops held [Date range] and the documents in [Discovery Folder].
- Write a solution blueprint covering: business capabilities, D365 apps and modules in scope, Power Platform extensions, M365 and Teams collaboration, integrations, data migration, security roles and environment strategy.
- Build an integration inventory in Excel: source, target, direction, frequency, pattern (Dataverse / Logic Apps / Azure Integration Services) and complexity.
- Create an architecture slide showing the target landscape as labelled boxes and arrows.
- List open decisions and assumptions, each with an owner and due date.
- Visuals: include a target architecture diagram, an integration flow diagram, a data migration flow and an environment / ALM diagram – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Solution Blueprint] so the practice can reuse it.

Use skill named Solution Blueprint.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'Solution Blueprint'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/sa-01-solution-blueprint-skill.zip>
- Skill source: <skill/sa-01-solution-blueprint.md>

**Test pack contents:** [shared test pack](../shared/test-pack/)