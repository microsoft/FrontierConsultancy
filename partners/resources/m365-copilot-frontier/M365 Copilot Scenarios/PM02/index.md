# PM 02 — Steering committee pack and change control

| Section | Details |
|---|---|
| Persona | Project Manager (lead) · Engagement / Delivery Director |
| Category | Project Management · **Phase:** Post-sales · **Products:** Any D365 / M365 project · **Step tags:** Create · Research |
| Mode | Cowork + Skill (SteerCo Pack) |
| Goal | Prepare a decision-ready steering committee pack and assess change requests for scope, cost and timeline impact. |
| Output | A steering committee deck, a change-request impact assessment, a decisions-and-actions log and draft minutes after the meeting. |
| Workflow | Create -> Collect – plan, budget and change requests<br>Create -> Assess – change-request impact<br>Create -> Build – steering committee deck<br>Research -> Capture – decisions from the meeting transcript<br>Create -> Follow up – minutes and actions |
| Data sources | M365 Data, Project / Excel trackers, Meeting transcripts |
| Why Copilot | Budget burn, milestones, change requests and decisions sit across finance trackers, plans, emails and previous minutes. Cowork combines: data from Excel and plans, impact analysis, deck creation and minutes from the transcript. |
| Business value | Steering pack preparation: 1–2 days → 2–4 hrs<br>Change-request impact assessment: 50% faster<br>Decision turnaround: Decisions in the meeting<br>Minutes and follow-up: Same day |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'SteerCo Pack'.

~~~text
The steering committee for [Project Name] meets on [Date].
- Build a 6-slide pack: milestones vs baseline, budget burn vs plan from [Budget File], top 5 risks, change requests, decisions needed and next-period plan.
- For each open change request in [CR Folder], assess the impact on scope, effort, cost and go-live date, and recommend approve, defer or reject.
- After the meeting, use the transcript to draft minutes and update the decisions log, then draft a follow-up email to attendees for my review.
- Visuals: include a milestone timeline against baseline, a budget burn chart and a change-request impact chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [SteerCo Pack] so the practice can reuse it.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/pm-02-steerco-change-control.md>

~~~text
First download and add this skill, then use the skill:
skill/pm-02-steerco-change-control.md

The steering committee for [Project Name] meets on [Date].
- Build a 6-slide pack: milestones vs baseline, budget burn vs plan from [Budget File], top 5 risks, change requests, decisions needed and next-period plan.
- For each open change request in [CR Folder], assess the impact on scope, effort, cost and go-live date, and recommend approve, defer or reject.
- After the meeting, use the transcript to draft minutes and update the decisions log, then draft a follow-up email to attendees for my review.
- Visuals: include a milestone timeline against baseline, a budget burn chart and a change-request impact chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [SteerCo Pack] so the practice can reuse it.

Use skill named SteerCo Pack.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'SteerCo Pack'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/pm-02-steerco-change-control-skill.zip>
- Skill source: <skill/pm-02-steerco-change-control.md>

**Test pack contents:**

[shared test pack](../shared/test-pack/)