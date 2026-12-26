# Models and Framework Boundaries

## Model ownership

Reusable domain models live under `utilities/models/<language>/`. The TypeScript model catalog is the canonical home for shared enums, value objects, process models, and generated-origin model types.

Capability-specific models remain with their capability. Forms stay under `utilities/forms/typescript/`, validation models stay under `utilities/validation/typescript/`, and date models stay under `utilities/dates/typescript/`.

The shared TypeScript model index provides a stable aggregation point for consumers while individual capability boundaries remain explicit.

## Import boundaries

General-purpose utilities may depend on shared models but must not import React or another UI framework. Capability code may import models from the shared model boundary or from its own capability directory.

UI integrations belong under `ui/<language>/<framework>/`. React-specific imports, components, hooks, and framework lifecycle behavior must remain inside that boundary.

## Generated-origin cleanup

The previous generated model catalog used invalid relative paths and referenced a missing shared `AbstractMenuItem` definition. The canonical TypeScript model boundary now lives under `utilities/models/typescript/`, with explicit imports between model files and corrected capability-relative exports.

## Reusable patterns

Shared models should favor language-neutral concepts:

- identifiers and labels
- optional metadata
- validation/error results
- process state and process instances
- selectable options
- explicit enum-like states

Language implementations may use idiomatic types and APIs while preserving the same domain meaning. Framework concerns are not part of these contracts.

## Boundary rules

- `utilities/` contains reusable domain and utility behavior.
- `utilities/models/` owns shared domain models.
- Capability-specific models stay with their capability when they are not reusable domain concepts.
- `ui/` owns framework-dependent behavior.
- React imports must not appear in general-purpose utility or model modules.
- Generated-origin compatibility code should not become a second source of truth.
- Deployment remains manual and GitHub Actions are not part of the architecture.


## TypeScript shared model semantics

The shared entry point is `utilities/models/typescript/index.ts`. It re-exports the model types and selected capability types for consumers that prefer one import surface.

| Model | Public shape and meaning |
| --- | --- |
| `AbstractMenuItem` | Optional `id`, `label`, and `description` fields shared by menu entries. |
| `Metadata` | Optional string `key` and `value` pair. |
| `ModelError` | Required numeric `code` and string `message`. |
| `Option` | Required string `id`; optional `label` and `description`. |
| `LanguageCode` | String enum: `EN`, `DE`, `IT`, `FR`. |
| `MessageType` | String enum: `INFO`, `WARNING`, `ERROR`, `SOLUTION`. |
| `ProcessState` | Optional state enum: `IDLE`, `IN_PROGRESS`, or `TERMINATED`. |
| `ProcessInstance` | Optional `processId` and `processState`. |
| `ProcessItem` | Menu item plus optional `processDefinitionId`. |
| `ProcessCategory` | Menu item plus optional `icon` and child `items`. |
| `ProcessMenu` | Optional `wsToken` and menu `items`. |
| `StartCaseProcessInstance` | Optional `wsToken`, `processDefinitionId`, and `processState` reference. |

These are TypeScript compile-time interfaces and enums. Optional properties may be absent; the interfaces do not create defaults, validate untrusted JSON, freeze objects, or guarantee runtime immutability. Callers should validate external payloads at the boundary before treating them as these types.

## TypeScript forms input contracts

Forms remain a capability under `utilities/forms/typescript/`; the shared model index re-exports them but does not move their ownership.

| Type | Required fields | Optional fields / semantics |
| --- | --- | --- |
| `Form` | `formType: string` | `formId`, `processId`. Base for form variants. |
| `Forms` | None | `forms: Form[]`. Collection wrapper. |
| `FormSubmission` | None | `formId`, `values: InputValue[]`. |
| `InputValue` | None | `value: unknown`; consumers must validate the value against the matching form definition. |
| `QuestionForm` | Inherits `Form.formType` | Title, conclusion, introduction, prompt, question form type, validator. |
| `TextQuestionForm` | Inherits base form type | Optional row count. |
| `NumberQuestionForm` | Inherits base form type; requires `inputType` | `NumberInputType.INTEGERINPUT` or `FLOATINPUT`. |
| `DateQuestionForm` | Inherits base form type; requires `inputType` | `DateInputType` enum. |
| `ChoiceQuestionForm` | Inherits base form type | Choice form type and `Option[]`. |
| `SingleChoiceQuestionForm` / `MultipleChoiceQuestionForm` | Inherits choice form | No additional fields are declared. |
| `MessageForm` | Inherits `Form.formType` | Title, content, and `MessageType`. |

The generated interfaces describe data shape only. They do not define requiredness for optional properties, enforce single-versus-multiple selection, run validators, or coerce submitted values. The form's `formType` and variant-specific input type identify the intended control; validation remains an explicit caller responsibility.
