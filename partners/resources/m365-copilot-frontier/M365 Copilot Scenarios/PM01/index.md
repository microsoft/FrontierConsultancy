# PM 01 — Weekly status and RAID log with Cowork

| Section | Details |
|---|---|
| Persona | Project Manager (lead) · PMO Analyst · Workstream Leads |
| Category | Project Management · **Phase:** Post-sales · **Products:** Any D365 / M365 project · **Step tags:** Schedule · Create |
| Mode | Cowork + Skill (Weekly Status) |
| Goal | Give the project manager a weekly status report and an up-to-date RAID log without chasing workstream leads. |
| Output | A RAG status report, an updated RAID log, a Teams post to the project channel and nudges to owners of overdue actions. |
| Workflow | Schedule -> Gather – Teams, email, transcripts and backlog<br>Create -> Score – RAG by workstream<br>Schedule -> Update – RAID log<br>Create -> Draft – status report, Teams post and nudges<br>Schedule -> Schedule – every Friday afternoon |
| Data sources | M365 Data, Azure DevOps / Planner, Teams |
| Why Copilot | Project signals live in Azure DevOps or Project boards, Teams channels, emails, meeting transcripts and the RAID log. Cowork combines: cross-source signal gathering, RAG scoring and scheduled, approval-gated communication. |
| Business value | PM time on weekly reporting: 4–6 hrs saved per week<br>RAID log currency: Updated weekly, not monthly<br>Overdue actions: −20–30%<br>Status consistency: Same RAG logic every week |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'Weekly Status'.

~~~text
Every [Friday at 14:00], prepare the status for [Project Name].
- Read this week's project channel, emails tagged [Project Code], meeting transcripts and the backlog in [Azure DevOps / Planner].
- Score each workstream (Sales, Customer Service, F&O, Data, Integration, Change) Red / Amber / Green with a one-line reason.
- Update the RAID log in [RAID File]: add new risks and issues, close resolved ones, flag overdue actions.
- Draft the status report and a Teams post; show me both before anything is posted.
- Draft a reminder to each owner with overdue actions.
- Visuals: include a RAG heatmap by workstream, a sprint burndown chart and a RAID trend chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Weekly Status] and schedule it to run every week.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/pm-01-weekly-status-raid.md>

~~~text
First download and add this skill, then use the skill:
skill/pm-01-weekly-status-raid.md

Every [Friday at 14:00], prepare the status for [Project Name].
- Read this week's project channel, emails tagged [Project Code], meeting transcripts and the backlog in [Azure DevOps / Planner].
- Score each workstream (Sales, Customer Service, F&O, Data, Integration, Change) Red / Amber / Green with a one-line reason.
- Update the RAID log in [RAID File]: add new risks and issues, close resolved ones, flag overdue actions.
- Draft the status report and a Teams post; show me both before anything is posted.
- Draft a reminder to each owner with overdue actions.
- Visuals: include a RAG heatmap by workstream, a sprint burndown chart and a RAID trend chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Weekly Status] and schedule it to run every week.

Use skill named Weekly Status.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'Weekly Status'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/pm-01-weekly-status-raid-skill.zip>
- Skill source: <skill/pm-01-weekly-status-raid.md>

**Test pack contents:**

[shared test pack](../shared/test-pack/)