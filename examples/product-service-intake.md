# Example: Product Service Intake Portal

## User Prompt

```text
Use $project-start. I want to create a small portal where customers can request a service appointment, see what information is needed, and know whether their request is ready for scheduling. I want to discuss the first version before anyone starts building.
```

## Expected Project-Start Behavior

The assistant should recognize this as a user-facing product/service workflow. It should not jump into UI implementation or write tickets. It should restate the idea, infer a first user and service moment, create a persona/journey contract, and produce a concise kickoff note.

The assistant may ask a blocking question only if the service type materially changes the first loop. In this simulation, it proceeds with explicit assumptions because the first loop is clear enough to draft.

```text
I will treat this as a customer service intake portal for a generic appointment-based service.

Assumptions I am making:
- The first version is for customers requesting an appointment, not staff managing the full schedule.
- The portal should collect enough information to decide whether a request is ready for review.
- It should not confirm final appointment times automatically yet.

Project Start Note

Objective:
Create a first-version service intake portal where a customer can submit an appointment request, understand what information is required, and see whether the request is ready for scheduling review.

User / Scenario:
A customer needs help from an appointment-based service provider. They arrive with a practical problem, may not know what details the provider needs, and want confidence that their request will not disappear into a vague contact form.

First Loop:
Customer opens the intake form -> enters contact, preferred timing, service need, location or access details, and supporting notes -> portal validates required fields and shows readiness status -> customer submits -> customer sees a confirmation with next expected step.

Persona / Journey:
Persona:
Role: Customer requesting a service appointment.
Context: Has a time-sensitive need and wants to know what the provider requires before scheduling.
Goal: Submit a complete request that is ready for staff review.
Pain: Generic contact forms do not explain missing details, readiness, or next steps.
Boundary: Can submit and view their own request status, but cannot see staff queues, pricing rules, private notes, or other customer requests.
Decision: Decide whether they have provided enough information to submit now or need to gather more details.
Evidence Needed: Required-field status, submission confirmation, request reference, and expected response window.
Failure Consequence: If readiness is unclear, staff must follow up manually or the customer assumes the appointment is scheduled when it is not.
Current Workaround: Phone calls, email threads, or generic website forms.
Frequency / Timing: Used whenever a new appointment request is needed, often with moderate urgency.

Persona / Journey Contract

Persona:
Customer requesting an appointment for an appointment-based service. They need a clear path from service need to review-ready request, while staff-only scheduling and operational details stay hidden.

Journey:
| Stage | User Question | System Answer | Route / Step |
| --- | --- | --- | --- |
| Start | Is this the right place to request help? | Show service request purpose and basic eligibility. | Intake start |
| Describe | What details do I need to provide? | Ask for contact, service need, location/access, timing, and notes. | Intake form |
| Check | Is my request complete enough? | Show missing required fields and readiness status. | Review step |
| Submit | What happens after I send this? | Confirm submission, reference number, and expected response window. | Confirmation |
| Follow up | Can I refer to this later? | Provide request reference and support contact path. | Confirmation / email copy |

Route / Workflow Contract:
Entry: Customer lands on the request page from the service website or a shared link.
Core Task: Complete the appointment request form and reach a readiness review state.
Evidence / Trust: Required-field checks, clear draft versus ready status, request reference, and expected staff response window.
Exit: Confirmation page and optional email copy that tells the customer the request is submitted for review, not fully scheduled.
Forbidden Leakage: Staff queue details, internal priority scores, private pricing rules, hidden review notes, raw validation logs, or other customer information.

Acceptance Checks:
- A customer can start from the intake route and understand whether this request type fits.
- Required fields are visibly identified before submission.
- The readiness state distinguishes draft, missing information, and ready to submit.
- The confirmation clearly says the request is awaiting scheduling review, not automatically booked.
- The user can retain a request reference for follow-up.
- Staff-only operational details are not exposed to the customer.
- The first flow works on mobile because many customers will submit from a phone.

First UI / Workflow Slice:
A single guided intake flow: start page -> request form -> readiness review -> confirmation.

In Scope:
- Customer-facing intake route.
- Required service request fields.
- Readiness validation for missing information.
- Submission confirmation with request reference and response expectations.
- Basic mobile-friendly layout expectations.

Out of Scope:
- Staff scheduling dashboard.
- Calendar availability and automatic booking.
- Payments, quotes, or pricing rules.
- Customer accounts and request history.
- Notifications beyond a simple confirmation message.

Deliverables:
- A persona/journey note for future design and engineering sessions.
- A first-flow specification for intake, review, and confirmation.
- Later, after approval, a small prototype or implementation slice for the guided intake flow.

Validation:
- A test customer can complete the request without staff help.
- Missing required information is caught before submission.
- The confirmation language prevents the customer from mistaking request submission for a confirmed appointment.
- The flow hides internal scheduling and review details.

Context Files:
Recommended if this will continue beyond this conversation:
- README.md for project purpose and first-version usage.
- CURRENT_STATUS.md for decisions, open questions, and next actions.
- PERSONA_JOURNEY.md for the service intake contract.

Execution Mode:
Recommend context documentation first, then direct execution after approval. Multi-agent work is not needed yet because the first slice is small and the product assumptions still need owner confirmation.

First Slice:
Confirm the service category and required intake fields, then create PERSONA_JOURNEY.md and a minimal first-flow note before any UI build begins.
```

## Why It Stops Before Execution

The user asked to discuss the first version before building. The kickoff package is ready for approval or correction, but the skill should not create files, design screens, scaffold code, or assign workers until the user explicitly says to document or proceed.
