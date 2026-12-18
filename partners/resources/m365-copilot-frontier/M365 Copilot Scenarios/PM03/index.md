# PM 03 — Project and meeting management flow with scheduled Cowork tasks

| Section | Details |
|---|---|
| Persona | Project Manager (lead) · PMO Analyst |
| Category | Project Management · **Phase:** Post-sales · **Products:** Any D365 / M365 project · **Step tags:** Schedule · Create |
| Mode | Cowork + Skill (Meeting Rhythm) |
| Goal | Run the project's meeting rhythm automatically: agendas before each meeting, minutes and actions after, and a weekly roll-up to the PM — without manual chasing. |
| Output | Pre-meeting agendas, post-meeting minutes, an updated action tracker, owner reminders in Teams and a Friday project digest for the PM. |
| Workflow | Schedule -> Trigger – calendar, transcript and schedule events<br>Schedule -> Prepare – agendas from actions, RAID and last minutes<br>Create -> Capture – minutes, decisions and actions from transcripts<br>Schedule -> Update – action tracker and Teams reminders<br>Schedule -> Digest – Friday roll-up to the PM |
| Data sources | Calendar & transcripts, Teams, SharePoint / Planner |
| Why Copilot | Meeting rhythm work repeats every day across stand-ups, design authorities and steering committees, and the evidence sits in calendars, transcripts, Teams and trackers. Cowork runs the flow on a schedule, synthesises transcripts and trackers, and drafts every update for approval. |
| Business value | Agenda and minutes effort: ~80% automated<br>Meetings with minutes and actions: Up to 100%<br>Action closure rate: +20–30%<br>PM admin time: 3–5 hrs saved per week |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'Meeting Rhythm'.

~~~text
Set up scheduled Cowork tasks for [Project Name] that do the following:
- 24 hours before any meeting tagged [Project Code]: draft an agenda from open actions, RAID items and the last minutes, and post it in the meeting chat.
- When a transcript is available: write minutes with decisions and actions (owner, due date), update the action tracker in [Tracker List], and post a summary in the project channel.
- Every day at 09:00: send each owner a Teams reminder for actions due in the next 2 days or overdue.
- Every Friday at 15:00: send me a digest — decisions made, actions closed vs opened, overdue items and meetings without minutes.
- Visuals: include a meeting-rhythm calendar and an actions opened vs closed chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Meeting Rhythm] so the practice can reuse it.
Ask for my approval before posting anything to the customer's channel.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/pm-03-meeting-flow-scheduled.md>

~~~text
First download and add this skill, then use the skill:
skill/pm-03-meeting-flow-scheduled.md

Set up scheduled Cowork tasks for [Project Name] that do the following:
- 24 hours before any meeting tagged [Project Code]: draft an agenda from open actions, RAID items and the last minutes, and post it in the meeting chat.
- When a transcript is available: write minutes with decisions and actions (owner, due date), update the action tracker in [Tracker List], and post a summary in the project channel.
- Every day at 09:00: send each owner a Teams reminder for actions due in the next 2 days or overdue.
- Every Friday at 15:00: send me a digest — decisions made, actions closed vs opened, overdue items and meetings without minutes.
- Visuals: include a meeting-rhythm calendar and an actions opened vs closed chart – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Meeting Rhythm] so the practice can reuse it.
Ask for my approval before posting anything to the customer's channel.

Use skill named Meeting Rhythm.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'Meeting Rhythm'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/pm-03-meeting-flow-scheduled-skill.zip>
- Skill source: <skill/pm-03-meeting-flow-scheduled.md>

**Test pack contents:**

[shared test pack](../shared/test-pack/)