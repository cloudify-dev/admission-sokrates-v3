# PRD: Bulk Add Registration Batch

## 1. Overview

Build a new admission workflow for creating multiple registration batches across multiple school locations in one submission.

The current implementation supports creating one registration batch for one school location through `src/app/pages/admission/batch/batch-add`. This project must preserve that existing single-batch workflow and add a separate bulk workflow for users who need to create several batch records with mostly shared configuration.

Recommended product and technical approach:

- Keep the existing single add page at the current `/admission/batch/add` route.
- Add a new bulk add page, for example `/admission/batch/add-bulk`.
- Reuse existing single-batch concepts, validations, services, and payload field names wherever possible.
- Extract shared frontend logic later only where it reduces duplication, such as payload builders, step validation, date/time merging, final payment calculation, and quota validation.
- Avoid replacing the single-batch page with a large mode switch unless product later requires a unified wizard. Separate routes are easier to test, safer to release, and clearer for different user intentions.

## 2. Goals

- Allow admins to create more than one registration batch in one flow.
- Allow each batch slot to target one or more school locations.
- Support copying configuration from a previous batch slot to reduce repetitive input.
- Preserve existing single-batch behavior and payload compatibility.
- Provide a clear, backend-friendly bulk payload that is close to the existing single-batch `PUT /v1/batches` payload, expanded as one created batch record per batch slot and selected school location.
- Align UI with the installed frontend stack and current theme:
  - Angular 12 reactive forms.
  - Nebular 8 components and statuses.
  - Bootstrap 4 grid utilities already used in the module.
  - Existing app layout, sidebar, card, table, form, toastr, and SweetAlert patterns.

## 3. Non-Goals

- Do not remove or replace the existing single-batch creation page.
- Do not redesign the whole Batch module.
- Do not implement bulk editing of existing batches.
- Do not implement import from Excel/CSV in this scope.
- Do not change candidate registration behavior except where new batch records become available after creation.

## 4. Current Single-Batch Reference

Frontend:

- Page: `src/app/pages/admission/batch/batch-add`
- Component: `BatchAddComponent`
- Current route: `src/app/pages/admission/batch/batch-routing.module.ts`, child path `add`
- API wrapper: `AdmissionService.batchCreate(data)`
- Endpoint: `PUT /v1/batches`
- Translation system: `@ngx-translate/core` with JSON files loaded from `src/assets/i18n/*.json`

Current single-batch form fields include:

- `academic_year`
- `school_level_id`
- `school_location_id`
- `batch_name`
- `registration_max`
- `accepted_max`
- `year_level_is_closed`
- `start_datetime`
- `end_datetime`
- `start_time`
- `end_time`
- `custom_form_id`
- `registration_steps`
- `registration_payment_date`
- `registration_payment_amount`
- `test_result_detail`
- `is_online`
- `is_offline`
- `participant_category`
- `batch_notes`
- `form_code`
- `payment_first`
- `final_payments`
- `accumulation`
- `accepted_quota`
- `agreement_document`
- `total_fee`
- `include_all_year_levels`
- `final_payment_year_level`
- `total_fee_per_year_level`
- `year_levels`
- `agreements`

Current registration step names:

- `Registration`
- `Registration Payment`
- `Test Schedule`
- `Test Result`
- `Store`
- `Final Payment`

## 5. Proposed User Experience

The new page title should be `Bulk Add Registration Batch`.

The workflow should be a 5-step wizard matching the reference images:

1. Batch: names and periods.
2. Template: registration steps, form settings, and master batch quota.
3. Payment: registration payment and final payment settings.
4. School Setup: school locations, year-level quotas, and per-year-level final payments.
5. Preview: summary before submission.

Use Nebular `nb-stepper` for the wizard presentation. Step numbers should be clickable and should keep the familiar Nebular layout: step number above, label below, and a visible connector line between steps. Completed step indicators should use Nebular success green, matching `#00d68f`, to avoid confusing completed steps with the active step.

Stepper navigation rules:

- Clicking `Next`, `Back`, or a step number must run the same step validation rules.
- If validation fails, keep or move the user to the invalid step and invalid batch tab, show a translated warning, and highlight the specific invalid field.
- If navigation succeeds, reset the active batch tab to the first batch slot in the destination step. This prevents users from entering a new step while accidentally focused on a later batch slot.

### 5.1 Entry Point

Recommended entry points:

- Keep existing `Add Batch` action for single-batch creation.
- Add a second action labeled `Bulk Add Batch` or `Bulk Add Registration Batch`.
- If space is limited on the Batch list page, use a split button or dropdown:
  - `Add Batch`
  - `Bulk Add Batch`

### 5.2 Step 1: Batch

Purpose: define the academic year and one or more batch slots.

Fields:

- `academic_year` required, shared by all batch slots.
- Batch tabs, one tab per batch slot:
  - `Batch 1`, `Batch 2`, etc.
- For each batch slot:
  - `batch_name` required.
  - `start_datetime` required date.
  - `end_datetime` required date.
  - `start_time` required time.
  - `end_time` required time.
  - `copy_from_batch_slot_id` optional frontend-only action.

Actions:

- `+` tab: adds a new batch slot with default name `Batch N` and forces the wizard back to Step 1 because the new slot has required period fields.
- `Remove`: removes the selected slot, except at least one slot must remain.
- `Copy from Batch X`: copies configurable fields from another batch slot.
- `Cancel`
- `Next`

Validation:

- `academic_year` is required before continuing.
- Every batch slot must have a name, start date/time, and end date/time.
- End datetime must be greater than or equal to start datetime.
- Batch names should be unique within the submitted bulk request when the same school location is selected for more than one slot. Backend should enforce the final uniqueness rule.
- Time values must be saved as stable `HH:mm` strings in draft storage and restored into the time inputs after refresh.

### 5.3 Step 2: Template

Purpose: configure registration steps, registration form settings, and master batch quota for each batch slot.

The UI should retain batch tabs so users can configure each batch slot separately. If most batch slots should share the same settings, provide `Copy from Batch X` on this step.

Template copy behavior:

- Step 2 must provide a scoped `Copy template from batch` action.
- It copies only template-related fields from the selected source batch into the active batch:
  - `agreement_document`
  - `registration_steps`
  - step-level agreement document selections
  - `custom_form_id`
  - `test_result_detail`
  - `is_online`
  - `is_offline`
  - `participant_category`
  - `batch_notes`
  - `form_code`
  - `accepted_quota`
  - `registration_max`
  - `accepted_max`
- It must not copy Step 1 period fields, Step 3 payment values, Step 4 school locations, per-year-level quota values, per-year-level final-payment values, or preview state.

Shared controls per selected batch slot:

- `agreement_document`

Master quota controls are configured in Step 2 because they act as the default quota data for the batch:

- `accepted_quota`
- `registration_max`
- `accepted_max`, visible and required only when `accepted_quota` is true

`include_all_year_levels` remains in Step 4 because it controls whether the Step 2 master quota is expanded into editable year-level quota rows after school locations and year levels are available.

Registration steps UI:

- Use a two-column layout:
  - Available steps: check/uncheck which steps are active.
  - Step order: drag active steps to set the candidate flow order.
- Use Angular CDK drag/drop for ordering. No additional paid dependency is required.
- `Registration` is always active, but it can still be dragged so all active steps can be reordered consistently.
- `Store` is not used yet and should remain commented out/hidden until the business process needs it.
- Each active step has:
  - `step_name`
  - generated `step_order` based on drag order
  - `step_notes`
  - optional step-level agreement document selection when agreement documents are enabled
- Input controls for an unchecked step should be disabled, readonly, or absent so users cannot edit step order, notes, or agreement documents until that step is active.

Step-specific fields:

- `Registration`
  - Always selected by default.
  - Requires `custom_form_id`.
- `Registration Payment`
  - When checked, Step 3 shows and requires:
    - `registration_payment_date`
    - `registration_payment_amount`
- `Test Schedule`
  - Optional.
- `Test Result`
  - Optional.
  - Can keep existing `test_result_detail` behavior if used.
- `Store`
  - Optional.
- `Final Payment`
  - When checked, Step 3 shows final payment settings and must have at least one final payment row.
  - When unchecked, Step 3 hides final payment settings and frontend submits `final_payments: []`, `total_fee: 0`, and `total_fee_per_year_level: {}`.

Registration form fields:

- `custom_form_id` required. The default generated registration form should be auto-selected when the custom form list is loaded and no saved draft value overrides it.
- `is_online`
- `is_offline`
- At least one of `is_online` or `is_offline` must be true.
- `form_code` required.
- `batch_notes` required.
- `participant_category` required.

Validation:

- At least one registration step must be selected.
- `Registration` should remain selected by default and should not be accidentally omitted unless current business rules allow it.
- Checked steps require unique `step_order`.
- Drag order is the source of truth for `step_order`; before submit, frontend normalizes active steps sequentially with no gaps.
- `Test Schedule` order must be before `Test Result` when both are checked. If a drag/drop action violates this rule, show a warning toastr explaining that Test Result cannot be placed before Test Schedule and prevent or revert the invalid order.
- Registration payment date and amount are required only when `Registration Payment` is checked, and are edited in Step 3.

### 5.4 Step 3: Payment

Purpose: configure registration payment and final payments for each batch slot.

Controls:

- Registration payment section, shown only when the `Registration Payment` registration step is checked:
  - `registration_payment_amount`
  - `registration_payment_date`
- `accumulation`
- Final payment table:
  - `priority`
  - `fee`
  - `name`, selected from the admission payment category dropdown.
  - `due_date`
- `Add Final Payment`
- `Add Payment Category`, using the same payment-category creation concept as single add, shown in a compact modal.
- `Remove`
- `Set Same Due Date`, which copies the last edited due date in the current payment scope to all rows in that same scope.
- Computed `total_fee` when not per year level.
- Step 3 captures the base/master final-payment rows. If Step 4 later enables `final_payment_year_level`, these Step 3 rows become the default template copied into each year-level payment section.

Final payment controls are shown only when the `Final Payment` registration step is checked. When users check `Final Payment`, frontend should create one empty final-payment row automatically so the table is immediately editable instead of showing only headers.

Payment copy behavior:

- Step 3 must provide a scoped `Copy payment from batch` action.
- It copies only payment-related fields from the selected source batch into the active batch:
  - `registration_payment_date`
  - `registration_payment_amount`
  - `accumulation`
  - `final_payments`
  - computed payment totals
- It must only copy fields for payment steps that are active in the selected source batch. Example: if the source batch does not have `Final Payment` active, do not overwrite the active batch's final payment rows with empty data.
- It must not copy Step 1 period fields, Step 2 template/step activation, Step 4 schools/quotas, or preview state.
- If the active batch has neither `Registration Payment` nor `Final Payment` selected, Step 3 should show an informational empty state telling users that no payment steps are active for the current batch and that they can switch batch tabs or return to Template to enable payment steps.

Validation:

- If `Registration Payment` step is selected, `registration_payment_date` and `registration_payment_amount` are required.
- If `Final Payment` step is selected, at least one final payment row is required.
- If only one final payment row exists, the frontend should hide or disable its remove action so the user cannot violate the minimum-row rule.
- `fee`, `name`, and `due_date` are required for each final payment row.
- `fee` must be numeric and greater than or equal to 0.
- `priority` should be generated or normalized by the frontend based on row order before submitting.
- Step 3 final payment rows do not require `year_level_id`; Step 4 creates the year-level-specific rows and each submitted expanded payment includes `year_level_id` when `final_payment_year_level` is enabled there.
- Final-payment table actions should sit above the table on the left in this order: `Add Final Payment`, `Add Payment Category`, `Set Same Due Date`. Total fee should be displayed below the table on the left.

### 5.5 Step 4: School Setup

Purpose: select one or more school locations for each batch slot, then optionally configure year-level quotas and per-year-level final payments.

The UI should use batch tabs. Each batch slot can have a different set of school locations, quotas, and per-year-level final payments.

School location selector:

- Do not hard-code school groups.
- Load selectable schools from the existing admission API caller:
  - Frontend service method: `AdmissionService.getAdmissionFilteredSchoolLevelAndLocations(...)`
  - Backend endpoint: `POST /v1/academic/select-school-location-list`
- Group the API result by `school_name`, not by `school_level_name`.
- Example API item shape from the current response:

```json
{
  "school_id": "2",
  "school_name": "Puri",
  "school_location_id": "2",
  "school_level_id": "2",
  "school_level_name": "SD",
  "school_short_name": "SD NOTRE DAME",
  "order_number": 3
}
```

- Group header should represent `school_name`, for example `Puri`.
- Child rows should represent each school location/level combination under that school group, for example:
  - `KB Notre Dame Puri`
  - `TK Notre Dame Puri`
  - `SD Notre Dame`
  - `SMP Notre Dame`
  - `SMA Notre Dame`
- Each group row has:
  - Checkbox.
  - Group name.
  - Selected count, such as `2/5`, based on selected child rows inside that `school_name` group.
- Each school row has:
  - Checkbox.
  - School location display name. Prefer `school_short_name` when available; fallback to a readable combination of `school_level_name` and `school_name`.
  - Preserve `school_id`, `school_name`, `school_location_id`, `school_level_id`, `school_level_name`, `school_short_name`, and `order_number` in frontend state for payload generation and preview.
  - Available year levels, such as `1, 2, 3, 4, 5, 6`.
- Preserve the API order after grouping by `school_name`. Do not re-sort child rows by `school_location_id`, because the API order is expected to reflect the tenant's intended display order.
- Selected rows use the existing theme primary highlight.
- Include `Select all` and `Clear`.
- Show selected count.

Quota mode:

- `Shared`: one quota table applies to every selected school in the active batch slot. If `final_payment_year_level` is true, one final-payment-per-year-level section also applies to every selected school.
- `Per school`: each selected school has its own quota table. If `final_payment_year_level` is true, each selected school also has its own final-payment-per-year-level section.
- Step 4 should visually separate major sections with subtle horizontal dividers:
  - School Location
  - Year Level Quotas
  - Final Payment
  - Final Payment per Year Level
- School Location must be the first Step 4 section after `Copy school setup from batch`.
- `Include All Year Levels` belongs in the Step 4 quota setup area because it controls whether the Step 2 master quota is expanded into per-year-level quota rows.
- `Include Accepted Quota` is configured as master quota data in Step 2 and is carried into Step 4 as a linked setting. When enabled, Step 4 year-level quota rows include `accepted_max`; when disabled, they only include `registration_max`.
- `Include All Year Levels` affects only batch quota input layout and must not control final-payment visibility.
- Finance-related controls, including `Set Final Payment per Year Levels`, belong inside the Step 4 final-payment section and should not be placed in the quota section.
- If `Include All Year Levels` is false, Step 4 does not show the master quota inputs again; the submitted batch uses the Step 2 master `registration_max`/`accepted_max` values.
- If `Include All Year Levels` is false, do not show the `Year Level Quotas` title.
- Per-school accordions should follow the selected school selector order after grouping by `school_name`, instead of sorting by click order or by `school_location_id`.
- Step 4 accordions should allow multiple sections to remain open at once.
- Accordion header metadata, such as total fee or level count, should not overlap with the accordion expand/collapse icon. Use a dedicated header content layout with reserved icon space.
- Nested final-payment accordions in `Per school` mode should be visually indented so the school/location accordion and year-level accordion are easy to distinguish.
- Step 4 tables should center row and column content vertically and horizontally for easier scanning.
- Step 4 should show concise section notes:
  - For quotas, if `Include All Year Levels` is enabled: Step 2 batch quota values are used as the master template, and per-year-level quotas are edited in Step 4 after school year levels are available.
  - For quotas, if `Include All Year Levels` is disabled: users can skip this section if they do not want to set quotas per year level.
  - For final payment, if `Set Final Payment per Year Levels` is enabled: Step 3 final-payment rows are used as the master template, and per-year-level payments are edited in Step 4 after school year levels are available.
  - For final payment, if `Set Final Payment per Year Levels` is disabled: users can skip this section if they do not want to set final payments per year level.

Quota fields:

- `year_level_id`
- `year_level_name`
- `year_level_is_closed`
- `registration_max`
- `accepted_max`, enabled only when `accepted_quota` is true.

Shared mode behavior:

- Show one `Year Level Quotas` table for all year levels available in selected schools.
- Shared year levels are deduplicated by unique year-level description, not by `year_level_id`, because different school locations can return different ids for equivalent levels.
- If selected schools do not all share the same year levels, display all involved year-level descriptions and apply only to schools that have that year-level description.
- Backend should ignore or reject impossible school/year-level combinations. Recommended behavior: frontend sends explicit per-school quotas after expanding shared values, so backend receives clear data.
- If `final_payment_year_level` is true, show `Final Payment per Year Level` below the standalone Step 4 final-payment section, regardless of whether `Include All Year Levels` is enabled for batch quotas. Each year-level section contains editable final-payment rows copied from the Step 3 base final-payment template by default.
- In shared mode, quota and final-payment-per-year-level values are expanded to each selected school that has the matching year-level description.

Per school mode behavior:

- Show collapsible sections per selected school.
- Each section contains year level quota rows for that school.
- If `final_payment_year_level` is true, show `Final Payment per Year Level` per selected school below the standalone Step 4 final-payment section, regardless of whether `Include All Year Levels` is enabled for batch quotas. Each selected school is treated independently, and each year level under that school has its own editable final-payment rows.
- Provide separate copy actions for each section:
  - `Copy quotas to same unit` copies only quota values from the current school/location to other selected rows in the same unit, identified by matching school level/unit such as SD-to-SD, when they share matching year levels.
  - `Copy payments to same unit` copies only per-year-level final-payment values from the current school/location to other selected rows in the same unit, identified by matching school level/unit such as SD-to-SD, when they share matching year levels.
  - These actions must not copy unrelated section data.
  - Show a concise explanation near the copy action so users understand it only copies to selected schools in the same unit with matching year levels.
- For per-school final payment, opening a selected school/location accordion should automatically open its nested year-level accordions so users can immediately review or edit all year-level payment rows.
- Per-year-level final-payment actions should mirror Step 3 action placement and order: `Add Final Payment`, `Add Payment Category`, `Set Same Due Date`. The `Set Same Due Date` value must come from the last edited due date in that exact scope, not from the first row.
- Step 4 should also provide a scoped `Copy school setup from batch` action that copies only Step 4 data from another batch slot: selected school locations, `include_all_year_levels`, quota mode, year-level quota values, `final_payment_year_level`, and per-year-level final-payment values. Master quota fields (`accepted_quota`, `registration_max`, and `accepted_max`) belong to Step 2 and should be copied by the Step 2 template copy action instead. It must not copy Step 1 batch dates or Step 3 base payment settings.

Year level API behavior:

- Current frontend should call the existing year-level API used by the single batch flow.
- Current endpoint accepts one `school_location_id` and one `school_level_id`; backend will later support multiple locations/levels.
- For shared mode, frontend maps returned year levels by unique `description`.
- For per-school mode, frontend maps returned year levels by `school_location_id`.
- If the current API returns no matching year levels for a selected school location, the frontend should leave that school's year-level quota/payment inputs blank instead of fabricating rows.

Validation:

- Each batch slot must select at least one school location.
- For each open year level:
  - `registration_max` is required and must be greater than or equal to 0.
  - If `accepted_quota` is true, `accepted_max` is required, greater than or equal to 0, and less than or equal to `registration_max`.
- If `year_level_is_closed` is true, quota values may be empty or 0 based on backend preference. Recommended: submit `registration_max: 0`, `accepted_max: 0`, and `year_level_is_closed: true`.
- Match the single add form behavior for closed year levels: quota inputs should become non-editable/read-only in the UI while the closed flag is active.
- If `Final Payment` and `final_payment_year_level` are both active, each visible per-year-level payment section must contain at least one row with valid `fee`, `name`, and `due_date`.

### 5.6 Step 5: Preview

Purpose: summarize the records that will be created before submitting.

Submit behavior:

- Clicking `Save N Batches` should validate all steps and then display a confirmation modal containing the exact JSON planning payload, including `api_calls[]`, that will be sent to the backend.
- If the user cancels the modal, remain on the Preview step and do not call the backend.
- If the user confirms, submit each `api_calls[].payload` sequentially to the bulk endpoint described in Section 7.
- While submitting, show a progress indicator for chunk submission. The active final chunk may show `99%` while waiting for the backend response; after all chunks succeed, show `100%`, clear the bulk draft, show a success message, and redirect to `/pages/admission/batch` after 5 seconds.

Summary cards:

- Total records to create.
- Total batch slots.
- Total school locations.
- Academic year.
- Display the value on top and the label below.

Per-batch preview:

- Batch name.
- Start and end datetime.
- School count badge.
- Table columns:
  - Number.
  - School.
  - Total batch quota.
  - Registration payment.
  - Final payment.

Preview display rules:

- Total batch quota should use the same effective data source as final payment: Step 2 master quota when per-year-level quota is disabled, or the sum of Step 4 year-level quota rows when `include_all_year_levels` is enabled.
- The originally entered `form_code` remains part of the backend payload, but is not displayed as a main Preview table column in the current UX.
- If `Registration Payment` is not active for a batch, display `Not activated` instead of `Rp. 0`.
- If `Final Payment` is not active for a batch, display `Not activated` instead of `Rp. 0`.
- Preview table headers and cells should be centered horizontally and vertically.

Actions:

- `Cancel`
- `Back`
- `Save N Batches`

Important count definition:

- `N` should represent actual batch records created, not only batch slots.
- Example: 2 batch slots x 4 school locations each = 8 created batch records.

## 6. Frontend Architecture Recommendation

Recommended structure:

- Keep `BatchAddComponent` unchanged for single add.
- Add a new component:
  - `src/app/pages/admission/batch/batch-add-bulk`
  - selector: `skr-batch-add-bulk`
  - route: `add-bulk`
- Add service method:
  - `AdmissionService.batchBulkCreate(data)`
  - recommended endpoint: `PUT /v1/batches/bulk`

Recommended shared frontend utilities for later implementation:

- `buildSingleBatchPayload(formValue, quotaValue, agreements)`
- `mergeDateAndTime(date, time)`
- `validateRegistrationSteps(steps)`
- `calculateFinalPaymentTotals(finalPayments, isPerYearLevel)`
- `expandSharedQuotasToSchoolLocations(selectedSchools, sharedQuotas)`

These can be plain private methods at first. Extract to a helper only if both `BatchAddComponent` and `BatchAddBulkComponent` use them cleanly.

## 7. Payload Design

### 7.1 Existing Single-Batch Payload Shape

The current frontend submits a flat object:

```json
{
  "academic_year": "2027-2028",
  "school_level_id": 2,
  "school_location_id": 10,
  "batch_name": "Batch 1",
  "registration_max": 100,
  "accepted_max": 80,
  "year_level_is_closed": false,
  "start_datetime": "2026-08-11T01:00:00.000Z",
  "end_datetime": "2026-08-11T09:00:00.000Z",
  "custom_form_id": 1,
  "registration_steps": [],
  "registration_payment_date": "2026-08-11T00:00:00.000Z",
  "registration_payment_amount": 10000000,
  "test_result_detail": false,
  "is_online": true,
  "is_offline": true,
  "participant_category": "External",
  "batch_notes": "Input Registration Notes",
  "form_code": "PPDB2728",
  "payment_first": false,
  "final_payments": [],
  "accumulation": true,
  "accepted_quota": true,
  "agreement_document": false,
  "total_fee": 2000000,
  "include_all_year_levels": true,
  "final_payment_year_level": false,
  "total_fee_per_year_level": {},
  "year_levels": [],
  "agreements": []
}
```

### 7.2 Recommended Bulk Payload Shape

Use expanded batch-location records. Each item inside a submitted `batches` array should be as close as possible to the existing single-batch payload, with explicit school location and year-level quota data.

Frontend submit preview shape:

- The payload modal shows a top-level planning object before the backend call starts.
- The planning object contains `api_calls[]`.
- Each `api_calls[].payload` is one actual backend request body sent to `PUT /v1/batches/bulk`.
- The frontend submits each planned API call sequentially after the user confirms the modal.
- This wrapper is frontend-facing for review, chunking, progress display, and debugging. Backend only needs to accept the nested `api_calls[].payload` body for each request.

Chunking rule:

- The frontend should send at most 10 expanded batch-location records per backend API call.
- A batch slot's selected school locations should stay together in one call when possible.
- If adding a whole batch slot would make the current call exceed 10 records, start a new call for that batch slot.
- If a single batch slot has more than 10 selected school locations, split that batch slot by school locations into chunks of 10.
- Examples:
  - Batch A with 5 schools + Batch B with 6 schools = 2 API calls: first 5, second 6.
  - Batch A with 5 schools + Batch B with 5 schools + Batch C with 1 school = 2 API calls: first 10, second 1.
  - Batch A with 5 schools + Batch B with 4 schools + Batch C with 3 schools = 2 API calls: first 9, second 3.

Current frontend implementation uses expanded-record chunking by `client_batch_slot_id`: it keeps a batch slot group together when the group fits within the 10-record limit, and splits only when a single slot exceeds the limit.

Recommended endpoint:

- `PUT /v1/batches/bulk`

Recommended backend request body for each `api_calls[].payload`:

```json
{
  "academic_year": "2027-2028",
  "source": "bulk_add_registration_batch",
  "batches": [
    {
      "client_batch_slot_id": "batch-1",
      "academic_year": "2027-2028",
      "batch_name": "Batch 1",
      "school_id": 2,
      "school_name": "Puri",
      "school_level_id": 2,
      "school_level_name": "SD",
      "school_location_id": 101,
      "school_short_name": "SD NOTRE DAME",
      "start_datetime": "2026-08-11T01:00:00.000Z",
      "end_datetime": "2026-08-11T09:00:00.000Z",
      "custom_form_id": 1,
      "registration_steps": [
        {
          "checked": true,
          "step_name": "Registration",
          "step_order": 1,
          "step_notes": null
        },
        {
          "checked": true,
          "step_name": "Registration Payment",
          "step_order": 2,
          "step_notes": null
        },
        {
          "checked": true,
          "step_name": "Final Payment",
          "step_order": 6,
          "step_notes": null
        }
      ],
      "registration_payment_date": "2026-08-11T00:00:00.000Z",
      "registration_payment_amount": 10000000,
      "test_result_detail": false,
      "is_online": true,
      "is_offline": true,
      "participant_category": "External",
      "batch_notes": "Input Registration Notes",
      "form_code": "PPDB2728",
      "payment_first": false,
      "final_payments": [
        {
          "priority": 1,
          "fee": 1000000,
          "name": "Pembayaran tanda jadi (DP)",
          "due_date": "2026-08-11T00:00:00.000Z"
        },
        {
          "priority": 2,
          "fee": 1000000,
          "name": "Uang Pendaftaran",
          "due_date": "2026-08-11T00:00:00.000Z"
        }
      ],
      "accumulation": true,
      "accepted_quota": true,
      "registration_max": null,
      "accepted_max": null,
      "agreement_document": false,
      "total_fee": 2000000,
      "include_all_year_levels": true,
      "final_payment_year_level": false,
      "total_fee_per_year_level": {},
      "year_levels": [
        {
          "year_level_id": 1,
          "year_level_name": "1",
          "year_level_is_closed": false,
          "registration_max": 100,
          "accepted_max": 80
        },
        {
          "year_level_id": 2,
          "year_level_name": "2",
          "year_level_is_closed": false,
          "registration_max": 100,
          "accepted_max": 80
        }
      ],
      "agreements": []
    }
  ]
}
```

Frontend planning wrapper example:

```json
{
  "academic_year": "2027-2028",
  "source": "bulk_add_registration_batch",
  "max_batches_per_api_call": 10,
  "total_generated_batches": 11,
  "total_api_calls": 2,
  "api_calls": [
    {
      "call_index": 1,
      "total_batches": 10,
      "client_batch_slot_ids": ["batch-1", "batch-2"],
      "payload": {
        "academic_year": "2027-2028",
        "source": "bulk_add_registration_batch",
        "batches": []
      }
    },
    {
      "call_index": 2,
      "total_batches": 1,
      "client_batch_slot_ids": ["batch-3"],
      "payload": {
        "academic_year": "2027-2028",
        "source": "bulk_add_registration_batch",
        "batches": []
      }
    }
  ]
}
```

In the real modal, each `payload.batches` array is populated with the expanded records. Empty arrays are shown above only to keep the wrapper example readable.

When `final_payment_year_level` is `true`, Step 4 owns the expanded final-payment values. The frontend keeps `final_payments` close to the existing single-batch shape by submitting a flattened list with `year_level_id` and `year_level_name`, and also includes the same expanded rows inside the matching `year_levels[]` item for readability:

```json
{
  "final_payment_year_level": true,
  "final_payments": [
    {
      "priority": 1,
      "fee": 1000000,
      "name": "Pembayaran tanda jadi (DP)",
      "due_date": "2026-08-11T00:00:00.000Z",
      "year_level_id": 5,
      "year_level_name": "1"
    }
  ],
  "total_fee_per_year_level": {
    "5": 1000000
  },
  "year_levels": [
    {
      "year_level_id": 5,
      "year_level_name": "1",
      "year_level_is_closed": false,
      "registration_max": 100,
      "accepted_max": 80,
      "final_payments": [
        {
          "priority": 1,
          "fee": 1000000,
          "name": "Pembayaran tanda jadi (DP)",
          "due_date": "2026-08-11T00:00:00.000Z",
          "year_level_id": 5,
          "year_level_name": "1"
        }
      ]
    }
  ]
}
```

### 7.3 Why This Payload Is Recommended

- It keeps each created record close to the current single-batch payload.
- Backend can process each `batches[]` item similarly to current `PUT /v1/batches`.
- The wrapper allows bulk-level metadata without polluting every record.
- `client_batch_slot_id` helps map backend validation errors back to the frontend batch tab.
- It avoids nested `school_locations` that would require backend expansion and make partial errors harder to display.

### 7.4 Alternative Payload

If backend strongly prefers receiving batch slots first and expanding schools server-side, use this shape:

```json
{
  "academic_year": "2027-2028",
  "batch_slots": [
    {
      "client_batch_slot_id": "batch-1",
      "batch_name": "Batch 1",
      "school_locations": [
        {
          "school_level_id": 2,
          "school_location_id": 101,
          "year_levels": []
        }
      ],
      "template": {},
      "payment": {}
    }
  ]
}
```

This is more compact but less close to the existing single-batch payload. The recommended `batches[]` expanded payload should be preferred unless payload size becomes a concern.

## 8. Backend Requirements

### 8.1 New Endpoint

Recommended:

- `PUT /v1/batches/bulk`

Behavior:

- Accept one bulk request.
- Validate all records before creation.
- Return record-level validation results if any record fails.
- Prefer atomic creation by default: if one record fails, create none.
- If backend chooses partial success, response must clearly identify succeeded and failed records and frontend must show this state. Atomic is simpler for this first release.

### 8.2 Backend Validation

Backend must validate:

- `academic_year` exists and is active/allowed.
- Each `school_location_id` and `school_level_id` relation is valid.
- User has permission to create batches for all requested school locations.
- Required fields from the single-batch endpoint remain required.
- Dates are valid and `end_datetime >= start_datetime`.
- At least one registration step is selected.
- Step orders are unique per batch record.
- `Test Schedule` order is before `Test Result` when both are selected.
- Registration payment fields are present when `Registration Payment` is selected.
- Final payment rows are present when `Final Payment` is selected.
- Quotas are valid per year level.
- `accepted_max <= registration_max`.
- `form_code` uniqueness rules are enforced.
- Duplicate records in the same request are detected before creation.

### 8.3 Suggested Response

Success:

```json
{
  "status": true,
  "message": "Batches created successfully",
  "data": {
    "created_count": 2,
    "batches": [
      {
        "client_batch_slot_id": "batch-1",
        "batch_id": 9001,
        "school_location_id": 101,
        "batch_name": "Batch 1",
        "form_code": "PPDB2728"
      }
    ]
  }
}
```

Validation error:

```json
{
  "status": false,
  "message": "Some batches are invalid",
  "data": {
    "errors": [
      {
        "client_batch_slot_id": "batch-1",
        "school_location_id": 101,
        "field": "form_code",
        "message": "Form code already exists"
      }
    ]
  }
}
```

## 9. Frontend Validation and Error Handling

Frontend should block navigation to the next step when current-step required data is invalid.

Validation should be done at these levels:

- Step-level validity.
- Active batch tab validity.
- All batch slots validity before preview.
- Full expanded payload validity before submit.

Error display:

- Use existing Nebular form error style and `small.form-text.text-danger`.
- Use `NbToastrService` for general success/failure.
- Avoid stacking duplicate toastr messages. If the same validation warning is triggered repeatedly, show only one current instance unless the message content is different.
- Use SweetAlert for blocking warnings that already match current batch behavior.
- Validation warnings should specify the invalid field where possible, not only the step or batch slot.
- Invalid fields should receive a short visual highlight animation, such as a subtle glowing/dimming border, so users can quickly find the problem.
- For backend record-level errors, show:
  - A general toaster/error alert.
  - Highlight invalid batch tab.
  - Highlight invalid school row or field where possible.

Loading states:

- Disable `Next`, `Back`, `Save N Batches`, the `+` batch tab, and destructive actions while submitting.
- Show `loading.save` equivalent for submit action.

Table styling:

- For all tables inside `batch-add-bulk`, table headers should use background color `#343a40`.
- Table headers should be centered horizontally and vertically.
- Step 3 final-payment table should center the `Priority` and `Action` columns horizontally and vertically; other body columns should be vertically centered.

## 10. Form Code

The current agreed behavior is to keep bulk add close to the single-batch form code behavior.

Requirements:

- User enters `form_code` on the Template step.
- Frontend should submit the original entered `form_code` value for each expanded batch-location record.
- Frontend preview currently displays total batch quota instead of form code, but the payload still includes the raw `form_code`.
- Frontend should not generate school/batch suffixes such as `prefix-school-batch` unless product later reintroduces that rule.
- Backend must be the source of truth for uniqueness.

## 11. Data Loading Requirements

Frontend needs data for:

- Academic year selection.
- School locations from `AdmissionService.getAdmissionFilteredSchoolLevelAndLocations(...)`, backed by `POST /v1/academic/select-school-location-list`.
- School location UI groups derived dynamically from API response field `school_name`.
- Year levels per school location and school level.
- Custom registration forms.
- Payment category settings for final-payment `name` dropdown:
  - Frontend service: `PaymentCategoryService.getAdmissionPaymentCategorySetting()`
  - Label/value should follow single add behavior: `category_name`.
- Agreement documents.
- Translation labels from the existing i18n JSON files.

Recommended backend/API support:

- Existing APIs may be reused where possible.
- The school selector must not hard-code school names, school levels, or school groups.
- `select-school-location-list` should provide or continue providing enough fields for grouping and display:
  - `school_id`
  - `school_name`
  - `school_location_id`
  - `school_level_id`
  - `school_level_name`
  - `school_short_name`
  - `order_number`
- If current school/year-level APIs are too slow for multiple schools, add a bulk lookup endpoint:

```json
{
  "academic_year": "2027-2028",
  "school_location_ids": [101, 102],
  "school_level_ids": [2]
}
```

Response should include school display names, school level groups, and available year levels. School codes are useful for display or future generated-code rules, but the current agreed payload submits the raw user-entered `form_code`.

## 12. Translation Requirements

Translation is required for this project and must be included in the implementation scope.

Requirements:

- Add translation keys for every new user-facing string in the bulk add page.
- Update all supported language files in `src/assets/i18n/`, especially `en.json` and `id.json` if both exist in the project.
- Use the existing `translate` pipe in templates, for example `{{ 'other.menu_admission.batch.bulk_add.title' | translate }}`.
- Use `TranslateService.instant(...)` or `TranslateService.get(...)` for TypeScript strings used in SweetAlert, toastr, dynamic button labels, validation messages, and generated UI labels.
- Do not hard-code visible English or Indonesian text in the new component, except temporary developer comments.
- Dynamic API data such as `school_name`, `school_short_name`, `school_level_name`, `batch_name`, and `form_code` should not be translated because they are tenant/school data.
- Keep translation key naming consistent with existing batch keys under `other.menu_admission.batch`.

Suggested key namespace:

```text
other.menu_admission.batch.bulk_add.title
other.menu_admission.batch.bulk_add.step.batch
other.menu_admission.batch.bulk_add.step.template
other.menu_admission.batch.bulk_add.step.payment
other.menu_admission.batch.bulk_add.step.school
other.menu_admission.batch.bulk_add.step.preview
other.menu_admission.batch.bulk_add.add_batch_slot
other.menu_admission.batch.bulk_add.copy_from_batch
other.menu_admission.batch.bulk_add.school_location
other.menu_admission.batch.bulk_add.selected_count
other.menu_admission.batch.bulk_add.select_all
other.menu_admission.batch.bulk_add.clear
other.menu_admission.batch.bulk_add.shared
other.menu_admission.batch.bulk_add.per_school
other.menu_admission.batch.bulk_add.year_level_quotas
other.menu_admission.batch.bulk_add.copy_to_same_unit
other.menu_admission.batch.bulk_add.save_batches
```

## 13. Permissions

The bulk page should follow the same permission rules as single add:

- User can only see/select school locations they are allowed to manage.
- Backend must re-check permissions for every requested school location.
- If a user loses permission during the workflow, submit should fail with record-level errors.

## 14. Accessibility and Responsive Behavior

- All checkboxes, buttons, and tabs must be keyboard reachable.
- Use visible labels, not placeholder-only required fields.
- The wizard should remain usable on smaller screens by stacking columns and allowing tables/selection panels to scroll horizontally only where necessary.
- Do not let tab labels, button text, or table cells overlap.
- Use current Nebular colors and statuses:
  - Primary for active step/tab.
  - Success for completed steps.
  - Danger for remove/errors.
  - Warning for cancel where currently used.

## 15. Acceptance Criteria

- Existing `/admission/batch/add` still works as single-batch creation.
- New bulk page is reachable from the Batch module.
- User can create at least two batch slots.
- User can select multiple school locations per batch slot.
- School selection groups are generated from `select-school-location-list` response data using `school_name`.
- No school grouping is hard-coded in frontend code.
- User can configure shared quotas.
- User can configure per-school quotas.
- User can copy settings from a previous batch slot.
- User can preview expanded records before submitting.
- Submit sends an expanded `batches[]` payload where each item is close to current single-batch payload.
- Submit preview groups expanded records into `api_calls[]`, where each `api_calls[].payload.batches` contains at most 10 expanded batch-location records unless a future backend contract explicitly changes the limit.
- After user confirmation, frontend submits `api_calls[]` sequentially, shows chunk progress, reaches `100%` on success, clears the draft, and redirects to `/pages/admission/batch` after 5 seconds.
- Frontend displays backend validation errors with enough context to identify the batch slot and school.
- No batch records are created inside a failed API call when backend validation fails for that call. Because frontend submits multiple chunks sequentially, already successful chunks may remain created unless backend later provides a global bulk transaction endpoint.
- All new user-facing labels, button text, table headers, validation messages, toastr messages, and SweetAlert text use translation keys.
- Required translation keys are added to all supported language JSON files.

## 16. Implementation Notes for Later

- Start by adding the new route and component rather than modifying `BatchAddComponent`.
- Mirror current field naming to reduce backend mapping risk.
- Use reactive forms with:
  - top-level `bulkBatchForm`
  - `batch_slots` as a `FormArray`
  - nested arrays for `registration_steps`, `final_payments`, selected schools, and quotas
- Keep UI components Nebular-native where possible:
  - `nb-card`
  - `nb-button`
  - `nb-checkbox`
  - `nb-datepicker`
  - `nb-timepicker`
  - `nb-tabset` or the existing tab style
  - `nb-icon`
- Use `ng-select` only where it already fits existing selection behavior.
- Avoid adding new dependencies for the wizard.
- Use Angular CDK drag/drop for registration-step ordering; do not add a paid or unnecessary drag/drop package.
- Build a grouped school selector by transforming `select-school-location-list` rows into groups keyed by `school_name`.
- Preserve the original API row values in selected-school state so the payload can use exact IDs and preview can use API display names.
- Add i18n keys at the same time as the component template and TypeScript messages; translation should not be treated as cleanup after implementation.
- Draft autosave should persist Step 1 time fields as stable `HH:mm` strings in local storage, then hydrate them back into timepicker-compatible values on restore. Submit payload should still use merged `start_datetime` and `end_datetime` Date values, not the draft-only time strings.

## 17. Open Questions

- Should bulk creation be atomic, or should partial success be allowed?
- Should `custom_form_id` be per batch slot or per school location?
- Should agreements be copied per batch slot only, or can they differ per school?
- Should registration and final payment dates be allowed to differ per school, or only per batch slot?
- What is the exact backend uniqueness rule for `batch_name` and `form_code`?
- Should closed year levels be submitted with empty quotas or zero quotas?
