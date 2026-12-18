# SA 02 — Fit-gap analysis and effort estimate

| Section | Details |
|---|---|
| Persona | Solution Architect (lead) · Functional Consultant · Bid Manager |
| Category | Solution Architecture · **Phase:** Pre-sales · **Products:** D365 (all) · **Step tags:** Create · Research |
| Mode | Cowork + Skill (Fit-Gap Estimator) |
| Goal | Produce a defensible fit-gap and a bottom-up estimate that pre-sales, delivery and commercial teams all trust. |
| Output | A fit-gap workbook with effort by work package, a gap-solution options summary and an estimate assumptions document. |
| Workflow | Create -> Classify – requirements against standard D365<br>Create -> Estimate – effort using the practice model<br>Create -> Benchmark – against past project actuals<br>Research -> Options – for every gap<br>Create -> Document – assumptions and exclusions |
| Data sources | M365 Data, Estimation templates, Dynamics 365 |
| Why Copilot | Requirements, standard D365 capabilities, estimation models and past project actuals are held in different places. Cowork combines: requirement classification, estimation-model application and output in Excel and Word. |
| Business value | Fit-gap classification effort: 50–70% faster<br>Estimate variance at close: Reduced by 10–20 pts<br>Gap options prepared: Every gap, not top 10<br>SOW assumptions quality: Fewer change requests |

## Cowork Prompt (Create your own skill)

Use this prompt in **Copilot Cowork** after you:
1. Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**.
2. Replace every value in square brackets with your own values.
3. Run the prompt and save it as a skill named 'Fit'.

~~~text
Take the requirements list in [Requirements File] for [Customer Name].
- Classify each requirement as Standard, Configuration, Extension (Power Platform / plug-in / X++), Integration, Report or Gap, with a short rationale.
- Apply our estimation model in [Estimation Template] and calculate effort by work package and role.
- For every Gap, propose two options (ISV, extension or process change) with pros and cons.
- Compare with actuals from [Similar Past Project] and flag any estimate more than [20%] out.
- Write the assumptions and exclusions for the statement of work.
- Visuals: include a fit-gap chart by module and an effort chart by work package and role – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Fit-Gap Estimator] so the practice can reuse it.
~~~

## Practice this scenario

You have two options:
1. **Option 1: Cowork Prompt (run directly from repo)**  
2. **Option 2: Cowork Prompt (download skill + download test pack)**

### Option 1: Cowork Prompt (run directly from repo)

Open Copilot Cowork ([Open Copilot Cowork](https://m365.cloud.microsoft/chat/)) and ensure you select **Cowork**, then run directly from repo paths with no downloads.

**Repo locations:**

- Test pack folder: [shared/test-pack](../shared/test-pack/)
- Skill source: <skill/sa-02-fit-gap-estimate.md>

~~~text
First download and add this skill, then use the skill:
skill/sa-02-fit-gap-estimate.md

Take the requirements list in [Requirements File] for [Customer Name].
- Classify each requirement as Standard, Configuration, Extension (Power Platform / plug-in / X++), Integration, Report or Gap, with a short rationale.
- Apply our estimation model in [Estimation Template] and calculate effort by work package and role.
- For every Gap, propose two options (ISV, extension or process change) with pros and cons.
- Compare with actuals from [Similar Past Project] and flag any estimate more than [20%] out.
- Write the assumptions and exclusions for the statement of work.
- Visuals: include a fit-gap chart by module and an effort chart by work package and role – diagrams as editable shapes in Word or PowerPoint, charts from the data.
Save this as a skill named [Fit-Gap Estimator] so the practice can reuse it.

Use skill named Fit.
~~~

### Option 2: Cowork Prompt (download skill + download test pack)

Open Copilot Cowork, download the reusable skill and place it in your **Cowork Skill** folder ([Microsoft Learn: cowork-customize](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)), download/save the full test pack locally, then replace bracketed values before running.
Run the prompt under **Cowork Prompt (Create your own skill)**, but do not create a new skill — use the existing skill 'Fit'.

**Download locations:**

- Test pack (ZIP): [frontier-test-pack.zip](../shared/frontier-test-pack.zip)
- Reusable skill (ZIP): <skill/sa-02-fit-gap-estimate-skill.zip>
- Skill source: <skill/sa-02-fit-gap-estimate.md>

**Test pack contents:** [shared test pack](../shared/test-pack/)