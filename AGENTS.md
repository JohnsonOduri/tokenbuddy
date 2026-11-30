# AGENTS.md --- TokenBuddy Mobile App Assessment

## 1. Mission

Build a polished, reliable **TokenBuddy healthcare appointment app** using
**React Native and TypeScript**, following the supplied 12 Stitch screens.

This is a short technical screening assignment. The evaluator explicitly
wants to assess:

-   React Native implementation skills
-   Component structure and code organisation
-   UI implementation quality
-   State management
-   Overall coding approach

The connected patient and provider experience includes:

1.  Splash and home
2.  Hospital discovery and hospital details
3.  Doctor profiles and availability previews
4.  Appointment date and time selection, review, and confirmation
5.  Upcoming and past appointments, including cancellation and details
6.  Patient profile and provider availability management

**Do not build or integrate a backend.** Use mock data and local state
to demonstrate the complete experience. An Android emulator is an
accepted demo target.

> Scope clarification: build the connected 12-screen experience rather
> than a standalone splash screen. The splash is a brief entry point;
> prioritise working discovery, booking, appointment management, and
> provider availability. Keep data local and do not add unrelated product
> features.

## 2. Working rules for the agent

Before changing files:

1.  Inspect the repository, `package.json`, app entry point, navigation
    setup, existing components, and styling conventions.
2.  Identify whether the project uses Expo or bare React Native.
    Preserve the existing setup.
3.  Check which dependencies are already installed. Prefer existing
    dependencies and React Native core APIs.
4.  Do not replace the project structure, upgrade packages, or introduce
    a new architecture without a concrete need.
5.  If the repository is empty, create the smallest clean React Native +
    TypeScript setup consistent with the available environment.
6.  Implement the complete feature; do not stop after generating a plan
    or static mock-up.
7.  Run the available type-check, lint, and test commands. Resolve
    errors introduced by the implementation.
8.  Do not claim a command passed unless it was actually run and its
    result was checked.

Keep the implementation appropriate for a 2--3 hour assessment:
complete, maintainable, and polished, without unnecessary abstraction.

## 3. Technical constraints

-   Language: TypeScript.
-   Framework: React Native.
-   Data source: local mock data.
-   Persistence: in-memory React state for the assessment. No API calls
    or database.
-   Platform: Android emulator must work. Avoid platform-specific code
    unless necessary.
-   Do not add authentication, payments, maps, notifications, backend
    services, or unrelated product features.
-   Do not add dependencies for functionality that can be implemented
    cleanly with the existing stack.
-   Use functional components and React hooks.
-   Avoid `any`. Define explicit types for provider data, dates, time
    slots, and component props.
-   Keep business logic separate from presentation where practical.
-   Do not use web-only elements such as `div`, `button`, or browser
    APIs.

## 4. Required screen and behaviour

Implement the following connected screens and journeys:

-   Splash and Home: enter the app, discover nearby hospitals and
    recommended doctors, and navigate to discovery.
-   Explore and Hospital Details: search/filter sample hospitals, view
    hospital information, and open a listed doctor.
-   Doctor Profile: show doctor details, preview availability, and start a
    booking for a selected date or time.
-   Select Date & Time, Review, and Confirmation: choose an unbooked
    available slot, review mock patient and visit details, then create
    one shared appointment record.
-   My Appointments and Appointment Details: view upcoming and past
    records, inspect details, and cancel a confirmed visit.
-   Patient Profile: show sample patient information and links to
    appointments and provider availability.
-   Provider Availability: manage date-specific slots using the
    requirements below.

### 4.1 Provider profile

Display a credible mock provider profile at the top of the screen.

Include, where appropriate to the mock data:

-   Provider name
-   Professional role or speciality
-   Profile image or a graceful initials/avatar fallback
-   One or two useful secondary details, such as clinic/location or
    experience

Use clearly labelled mock data. Do not imply that the data came from a
real service or user account.

### 4.2 Date selection

Provide a clear way to select the date for which availability is being
managed.

Requirements:

-   Show the currently selected date prominently.
-   Allow the user to move between dates and select a date.
-   Make the selected date visually distinguishable.
-   Update the availability shown when the selected date changes.
-   Use a sensible initial selected date.
-   Prevent invalid date handling and format dates consistently.
-   Keep the interaction usable on a narrow Android screen.

A horizontal upcoming-date selector is acceptable. A calendar component
is also acceptable if the project already has a suitable dependency. Do
not install a large calendar library solely for this small assessment.

### 4.3 Add available time slots

Allow the provider to add availability to the currently selected date.

Each time slot should have:

-   A start time
-   An end time
-   A clear representation of its status as available

The interaction must let the user choose or enter both times and confirm
the new slot.

Validation is required:

-   Both start and end times must be present.
-   End time must be later than start time.
-   Reject duplicate slots.
-   Reject overlapping slots on the same date.
-   Show a concise, understandable validation message.
-   Do not add an invalid slot to state.
-   A slot on one date must not accidentally appear on another date.

Use a consistent time format throughout the app. A 12-hour display with
AM/PM is acceptable; store and compare times in a consistent
machine-friendly representation.

### 4.4 Remove available time slots

-   Each saved slot must have an obvious remove action.
-   Removing a slot must update the visible list immediately.
-   Removing a slot must affect only that slot on the selected date.
-   If a confirmation is useful, keep it lightweight; do not make a
    simple removal flow unnecessarily cumbersome.

### 4.5 Display saved availability

-   Show all availability slots for the selected date.
-   Present slots in chronological order.
-   Show a useful empty state when no slots have been added for that
    date.
-   After adding or removing a slot, update the displayed list
    immediately.
-   When switching away from a date and returning, retain that date's
    changes for the current app session.
-   Make it clear which date the displayed slots belong to.

## 5. State and data model

Use a predictable state model. Keep date-specific availability separate
so that changing the selected date does not overwrite another date's
slots.

A suitable starting point is:

``` ts
type Provider = {
  id: string;
  name: string;
  specialty: string;
  location?: string;
  experienceYears?: number;
  avatarUrl?: string;
};

type TimeSlot = {
  id: string;
  startTime: string; // Normalised 24-hour HH:mm
  endTime: string;   // Normalised 24-hour HH:mm
};

type AvailabilityByDate = Record<string, TimeSlot[]>;
// Date keys use YYYY-MM-DD.
```

Use stable IDs for slots. Do not use array indexes as persistent
identifiers.

Suggested state:

-   `selectedDate`: selected date in `YYYY-MM-DD` format
-   `availabilityByDate`: date-keyed collection of time slots
-   Form state for the proposed start and end times
-   A concise validation/error state where needed

Initial mock data should demonstrate that the screen can display
existing availability. Include at least one date with multiple slots and
another date with no slots, so both populated and empty states can be
checked.

### State rules

-   Derive the visible slots from `availabilityByDate[selectedDate]`.
-   Sort a copy of the slots for display; do not mutate state while
    sorting.
-   Add and remove slots through focused handler functions.
-   Update state immutably.
-   Use functional state updates when the next value depends on the
    previous value.
-   Reset or close the add-slot form appropriately after a successful
    addition.
-   Keep validation logic reusable and independently testable where
    practical.

## 6. Component organisation

Use a small, understandable component hierarchy. Adapt names to the
existing project rather than forcing a particular folder structure.

Suggested separation:

-   `ProviderAvailabilityScreen` --- screen composition and state
    orchestration
-   `ProviderProfileCard` --- provider information
-   `DateSelector` --- date navigation and selection
-   `AvailabilitySection` --- selected date heading and slot list
-   `TimeSlotCard` --- one availability slot and its remove action
-   `AddTimeSlotForm` or `AddTimeSlotModal` --- time entry and
    submission
-   `EmptyAvailabilityState` --- no-slots message and next action

Suggested supporting modules:

-   `types/availability.ts` --- domain types
-   `utils/time.ts` --- time parsing, formatting, comparison, and
    overlap checks
-   `data/mockProvider.ts` --- mock provider and initial availability

Do not create a component for every tiny element. Keep components
cohesive, props explicit, and state ownership easy to follow.

## 7. Quality expectations

The result should feel like a small, finished mobile feature rather than
a rough prototype.

### Visual implementation

-   Establish a consistent spacing, typography, and colour system.
-   Use clear hierarchy: provider identity, selected date, availability
    list, and add action.
-   Use readable text sizes and sufficient contrast.
-   Use consistent card shapes, borders, and corner radii.
-   Make primary and destructive actions visually distinct.
-   Ensure touch targets are comfortable on a phone.
-   Respect safe areas and avoid content being hidden behind system bars
    or the keyboard.
-   Support smaller screens without horizontal overflow.
-   Handle scrolling correctly when the keyboard is open.
-   Avoid excessive decoration, unnecessary gradients, or animations
    that do not improve usability.
-   Use a coherent icon approach. Do not mix random icon styles.

### Interaction quality

-   Every visible action must work.
-   Provide immediate feedback after successful add/remove actions.
-   Prevent accidental double submission.
-   Keep the add-slot flow short and understandable.
-   Ensure date switching, adding, and removing work together without
    stale state.
-   Avoid placeholder buttons or controls that look interactive but do
    nothing.

### Accessibility

-   Give interactive controls meaningful accessibility labels.
-   Do not communicate state using colour alone.
-   Maintain readable contrast and touch target sizes.
-   Ensure the key actions can be understood by screen readers.

## 8. Time handling and validation

Implement time utilities in one place rather than duplicating comparison
logic in components.

Recommended approach:

1.  Parse `HH:mm` into minutes since midnight.

2.  Validate that both values are valid times.

3.  Require `startMinutes < endMinutes`.

4.  Treat slots as overlapping when:

    `newStart < existingEnd && newEnd > existingStart`

5.  Check overlaps only against slots belonging to the selected date.

6.  Sort slots by start time before display.

For this assessment, slots should be within the same day. Do not add
overnight-slot support unless the existing requirements or project
explicitly demand it.

If using a native time picker dependency, first check whether it is
already installed and compatible with the project. Otherwise, use a
simple, reliable time-entry approach that works on Android and validates
input.

## 9. Error and empty states

At minimum, handle:

-   No availability for the selected date
-   Missing start or end time
-   Invalid time input
-   End time earlier than or equal to start time
-   Duplicate time slot
-   Overlapping time slot

Messages should explain what the user needs to correct. Do not silently
ignore invalid submissions.

## 10. Verification checklist

Before considering the task complete, verify each item:

### Profile and date

-   [ ] Provider information is visible and laid out correctly.
-   [ ] A selected date is clearly indicated.
-   [ ] The user can select another date.
-   [ ] The availability list changes with the selected date.
-   [ ] Changes remain associated with the correct date when navigating
    back and forth.

### Time-slot management

-   [ ] A valid time slot can be added.
-   [ ] The new slot appears immediately.
-   [ ] Slots appear in chronological order.
-   [ ] A slot can be removed.
-   [ ] Removing one slot leaves other slots unchanged.
-   [ ] Missing times are rejected.
-   [ ] Invalid start/end ordering is rejected.
-   [ ] Duplicate slots are rejected.
-   [ ] Overlapping slots are rejected.
-   [ ] Validation feedback is understandable.

### Engineering quality

-   [ ] TypeScript types are explicit and there are no avoidable `any`
    types.
-   [ ] Components have clear responsibilities.
-   [ ] State updates are immutable.
-   [ ] Date-specific state is handled correctly.
-   [ ] No backend or network integration has been added.
-   [ ] No dead controls or unfinished placeholder interactions remain.
-   [ ] No new TypeScript or lint errors are introduced.
-   [ ] The app launches and can be demonstrated in an Android emulator.

## 11. Testing priorities

If the repository has a test setup, add focused tests for the most
failure-prone logic:

-   Time parsing and formatting
-   Start/end validation
-   Duplicate detection
-   Overlap detection
-   Chronological sorting

Also manually test the full interaction sequence:

1.  Open the screen and inspect the mock provider profile.
2.  Select a date with existing availability.
3.  Add a valid slot.
4.  Confirm it appears in the correct order.
5.  Try to add an overlapping slot and confirm it is rejected.
6.  Remove a slot.
7.  Switch to a different date.
8.  Add a slot there.
9.  Return to the first date and confirm its availability is unchanged.
10. Select a date with no slots and confirm the empty state is shown.

Do not add a testing framework solely for a few tests if the project has
no test infrastructure and the setup would consume a disproportionate
amount of assessment time. In that case, keep the utility functions
testable and perform the manual verification above.

## 12. Delivery

Prepare the repository so the evaluator can understand and run it.

-   Keep the code clean and remove unused imports, dead code, and
    temporary debugging statements.
-   Include only dependencies that are genuinely needed.
-   Ensure the existing project start command works.
-   Add or update the README with concise setup and run instructions if
    the project does not already have them.
-   Include a short explanation of the implemented features and the fact
    that data is mocked and held locally.
-   Do not claim backend persistence; state clearly that data is local
    and session-only.
-   Be prepared to demonstrate profile display, date selection, adding
    slots, removing slots, validation, and date-specific state.

## 13. Final instruction

Prioritise **correct behaviour, clean TypeScript, sensible component
boundaries, and a polished implementation** over feature count.

Do not invent requirements or expand the product scope. If a detail is
unspecified, choose the simplest professional implementation, keep it
consistent with the existing codebase, and make the decision easy to
explain during a technical discussion.
