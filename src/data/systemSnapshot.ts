export const systemSnapshot = [
  {
    step: "Input Change",
    title: "User Interaction",
    description:
      "User actions update local state through controlled inputs or events. No side effects yet.",
  },
  {
    step: "State Derivation",
    title: "Derived State",
    description:
      "Relevant data is recomputed deterministically from source state to avoid duplication or drift.",
  },
  {
    step: "Backend Sync",
    title: "API / Stream Update",
    description:
      "State changes are synchronized with backend services or real-time streams when required.",
  },
  {
    step: "UI Reconciliation",
    title: "Render Pass",
    description:
      "UI reconciles changes predictably, prioritizing correctness and visual stability.",
  },
  {
    step: "User Trust",
    title: "Observable Result",
    description:
      "The user sees a clear, explainable outcome that matches expectations.",
  },
];
