export const initialTasks = [
  {
    id: "TASK-101",
    title: "Database Schema & Entity Relationship Diagram",
    description: "Design PostgreSQL schema for user authentication, project tasks, team assignments, and milestone tracking. Document relations in ERD format.",
    assignee: "Alex Rivera",
    priority: "High",
    status: "Completed",
    dueDate: "2026-09-02",
    category: "Backend",
    subtasks: [
      { id: "st-1", text: "Draft ERD diagram", completed: true },
      { id: "st-2", text: "Create migration scripts", completed: true },
      { id: "st-3", text: "Validate foreign key constraints", completed: true }
    ],
    createdAt: "2026-08-20"
  },
  {
    id: "TASK-102",
    title: "React UI Wireframes & Component Hierarchy",
    description: "Create responsive page layouts for Dashboard, Task Board, Details, and Analytics view. Ensure accessible color contrast and clean navigation.",
    assignee: "Samantha Chen",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-09-05",
    category: "UI/UX",
    subtasks: [
      { id: "st-4", text: "Figma interactive prototype", completed: true },
      { id: "st-5", text: "Mobile responsive wireframes", completed: true },
      { id: "st-6", text: "Component props specification", completed: false }
    ],
    createdAt: "2026-08-22"
  },
  {
    id: "TASK-103",
    title: "REST API Endpoint Integration & Mock Context",
    description: "Build state management context using React Hooks and local Storage persistence for CRUD task operations.",
    assignee: "Marcus Vance",
    priority: "Medium",
    status: "In Progress",
    dueDate: "2026-09-08",
    category: "Frontend",
    subtasks: [
      { id: "st-7", text: "Setup TaskContext & hooks", completed: true },
      { id: "st-8", text: "Implement LocalStorage sync", completed: true },
      { id: "st-9", text: "Write API response handlers", completed: false }
    ],
    createdAt: "2026-08-24"
  },
  {
    id: "TASK-104",
    title: "Form Validation & Controlled Components",
    description: "Implement interactive validation rules for task addition and editing forms, preventing empty submissions or short titles.",
    assignee: "Priya Sharma",
    priority: "High",
    status: "To Do",
    dueDate: "2026-09-10",
    category: "Frontend",
    subtasks: [
      { id: "st-10", text: "Title length validation (> 3 chars)", completed: false },
      { id: "st-11", text: "Description validation (> 10 chars)", completed: false },
      { id: "st-12", text: "Due date validation check", completed: false }
    ],
    createdAt: "2026-08-25"
  },
  {
    id: "TASK-105",
    title: "Project Presentation & Final Demo Video",
    description: "Prepare presentation slides, screen recording walkthrough video, and document technical architecture for college project submission.",
    assignee: "Jordan Taylor",
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-09-15",
    category: "Documentation",
    subtasks: [
      { id: "st-13", text: "Outline slide presentation deck", completed: false },
      { id: "st-14", text: "Record screen walkthrough video", completed: false }
    ],
    createdAt: "2026-08-26"
  },
  {
    id: "TASK-106",
    title: "Unit Testing & Cross-Browser Verification",
    description: "Verify application compatibility across Chrome, Firefox, Edge, and Safari on desktop and mobile viewports.",
    assignee: "Alex Rivera",
    priority: "Low",
    status: "Under Review",
    dueDate: "2026-09-06",
    category: "QA",
    subtasks: [
      { id: "st-15", text: "Desktop browser check", completed: true },
      { id: "st-16", text: "Mobile viewport check", completed: true },
      { id: "st-17", text: "Local storage persistence test", completed: false }
    ],
    createdAt: "2026-08-26"
  }
];

export const TEAM_MEMBERS = [
  "Alex Rivera",
  "Samantha Chen",
  "Marcus Vance",
  "Priya Sharma",
  "Jordan Taylor"
];

export const TASK_CATEGORIES = [
  "Frontend",
  "Backend",
  "UI/UX",
  "QA",
  "Documentation",
  "DevOps"
];
