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

Forms are owned by `utilities/forms/typescript/`. The shared TypeScript model index re-exports these capability types, but does not move their ownership. This reference reflects the current interfaces and enum values in the repository.

### Form inheritance

```text
Form
├── QuestionForm
│   ├── TextQuestionForm
│   ├── NumberQuestionForm
│   ├── DateQuestionForm
│   └── ChoiceQuestionForm
│       ├── SingleChoiceQuestionForm
│       └── MultipleChoiceQuestionForm
└── MessageForm
```

### Interfaces and fields

| Type | Inheritance | Required fields | Optional fields |
| --- | --- | --- | --- |
| `Form` | — | `formType: string` | `formId?: string`, `processId?: string` |
| `Forms` | — | None | `forms?: Form[]` |
| `FormSubmission` | — | None | `formId?: string`, `values?: InputValue[]` |
| `InputValue` | — | None | `value?: unknown` |
| `QuestionForm` | `Form` | Inherits `formType` | `title?: string`, `conclusion?: string`, `introduction?: string`, `prompt?: string`, `questionFormType?: string`, `validator?: Validator` |
| `TextQuestionForm` | `QuestionForm` | Inherits `formType` | `rows?: number` |
| `NumberQuestionForm` | `QuestionForm` | Inherits `formType`; `inputType: NumberInputType` | None |
| `DateQuestionForm` | `QuestionForm` | Inherits `formType`; `inputType: DateInputType` | None |
| `ChoiceQuestionForm` | `QuestionForm` | Inherits `formType` | `choiceQuestionFormType?: string`, `options?: Option[]` |
| `SingleChoiceQuestionForm` | `ChoiceQuestionForm` | Inherits `formType` | Inherits choice fields; no additional fields |
| `MultipleChoiceQuestionForm` | `ChoiceQuestionForm` | Inherits `formType` | Inherits choice fields; no additional fields |
| `MessageForm` | `Form` | Inherits `formType` | `title?: string`, `content?: string`, `messageType?: MessageType` |

### Supporting types and enum values

| Type | Required fields or values |
| --- | --- |
| `Option` | `id: string`; optional `label?: string` and `description?: string` |
| `Validator` | `validatorType: string` |
| `NumberInputType` | `INTEGERINPUT` serializes as `INTEGER_INPUT`; `FLOATINPUT` serializes as `FLOAT_INPUT` |
| `DateInputType` | `TIME` serializes as `TIME`; `DATE` as `DATE`; `DATETIME` as `DATE_TIME` |
| `MessageType` | `INFO`, `WARNING`, `ERROR`, `SOLUTION` |

### Relationships and limits

- `Forms.forms` is an optional list of `Form` values. Every concrete form variant inherits the required `formType` field from `Form`.
- `QuestionForm` is the shared base for text, number, date, and choice questions. Only number and date questions declare a required `inputType` in the current interfaces.
- `ChoiceQuestionForm.options` contains `Option` values. The single-choice and multiple-choice interfaces add no fields, so selection cardinality is not enforced by these TypeScript shapes.
- `FormSubmission.formId` is the optional form-level reference; the interface does not require it to match an existing `Form.formId`. `FormSubmission.values` contains `InputValue` objects.
- Each `InputValue.value` is typed as `unknown`. The current model does not define a question identifier on an `InputValue` or validate a submitted value against a form definition.
- `MessageForm` is a `Form` variant, not a `QuestionForm`. Its `messageType` is an optional `MessageType`.
- A `QuestionForm.validator` references a `Validator`, whose current interface requires only a string `validatorType`.

These are compile-time TypeScript interfaces and enums. Optional properties may be absent; the types do not create defaults, validate untrusted JSON, enforce single-versus-multiple selection, execute validators, coerce submitted values, or guarantee runtime immutability. Validate external payloads and submitted values at the application boundary before relying on these shapes.
