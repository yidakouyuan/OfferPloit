# Product Structure and UX Strategy

## 1. Product Positioning

**Product Definition:** An AI-driven workspace that transforms chaotic job hunting into a structured, trackable, and continuously improving pipeline.

**Top 3 User Pain Points:**

- **Fragmented Tracking:** Losing track of deadlines, recruiter emails, and portal logins across dozens of concurrent applications.

- **Post-Interview Memory Drain:** Forgetting specific questions asked or stumbling points shortly after an interview concludes.

- **Analysis Paralysis:** Lacking objective feedback on why rejections happen and not knowing exactly what to practice for the next round.

**Top 3 Product Principles:**

- **Forward Momentum:** Every screen must clearly answer, "What is the very next action I need to take?"

- **Frictionless Capture:** Logging a job or an interview must be as fast as a quick note, minimizing manual data entry.

- **Clarity Over Density:** Use a high signal-to-noise ratio. Surface actionable AI insights rather than overwhelming the user with raw data.

---

## 2. Information Architecture

**Sitemap:**

- Dashboard (Home)

- Pipeline (Job Board & List Views)

- Reviews (Interview Log Archive)

- Insights (Analytics & Weak Points)

- Settings

**Primary Navigation:**

A persistent left-aligned sidebar containing the core links above, a global "Quick Add" button, and a user profile dropdown at the bottom.

**Page Hierarchy:**

The architecture is flat and wide to reduce clicks. The deepest traversal is three levels: Pipeline -> Job Detail -> Interview Review. Most tasks can be completed at the top level or via global command palettes.

---

## 3. Design System

**Visual Style Direction:**

Hyper-clean, utility-driven, and structurally rigid. Inspired by Linear and Notion. Information is compartmentalized into discrete cards with subtle borders rather than heavy drop shadows.

**Color Palette:**

- **Backgrounds:** App Canvas `#F9FAFB` (Very light gray), Card Surface `#FFFFFF`.

- **Typography:** Primary Text `#111827` (Near black), Secondary Text `#6B7280` (Medium gray).

- **Primary Accent:** `#4F46E5` (Indigo) for primary actions and focused states.

- **Semantic Accents:** `#10B981` (Emerald) for offers/success, `#F59E0B` (Amber) for pending/warning, `#EF4444` (Rose) for rejections/danger.

**Typography:**

Inter or Roboto. Highly legible sans-serif. Clean, geometric, and optimized for data-dense screens. Base size is 14px for app interfaces, scaling up for headings.

**Spacing System:**

Strict 4pt/8pt grid. 8px for micro-component spacing (icon to text), 16px for internal card padding, 24px or 32px for section layouts.

**Border Radius & Shadows:**

- **Radius:** 6px for buttons and inputs, 8px for cards and modals. Professional but approachable.

- **Shadows:** Cards use a 1px solid border (`#E5E7EB`) with zero shadow to stay flat. Soft drop shadows are reserved exclusively for floating elements (modals, dropdown menus, tooltips) to indicate Z-axis elevation.

**Icon Style:**

Lucide or Phosphor icons. 1.5px stroke weight. Sharp, un-filled (except for active states), and strictly monochrome unless conveying semantic status.

**Component Behavior Principles:**

Hover states should visibly highlight interactable rows. Destructive actions require secondary confirmation. Loading states use skeleton screens mirroring the final layout rather than generic spinners.

---

## 4. Key Page Specs

### Dashboard

**Page Goal:** Act as the daily launchpad, summarizing urgent tasks and recent momentum.

**Target User Action:** Click into an upcoming interview prep or log a newly completed interview.

**Layout Structure:** Two-column asymmetric (70/30). Left: Urgent actions and timeline. Right: Quick stats and AI recommendations.

**Key Modules:** "Up Next" (interviews in next 48 hours), "Pending Actions" (follow-ups needed), "Recent Pipeline Activity".

**Main Components:** Topbar (greeting), Stat Cards (mini), Timeline Items.

**Empty States:** A friendly illustration with a prominent "Add your first job application" CTA.

**Error States:** Failsafe "Unable to load schedule" with a manual refresh button.

**Recommended CTA Hierarchy:** 1. Primary: "Log Interview". 2. Secondary: "Add Job". 3. Tertiary: "View full pipeline".

### Job Board

**Page Goal:** Provide a bird's-eye view of all active applications.

**Target User Action:** Update application statuses and add new opportunities.

**Layout Structure:** Full-width header with Board (Kanban) / List (Table) toggle controls. Full-width scrolling content area.

**Key Modules:** View toggles, Search/Filter bar, Kanban Columns (Wishlist, Applied, Interviewing, Offer, Rejected).

**Main Components:** Job Cards (draggable), Status Badges, Quick-add row.

**Empty States:** Clear column dropping zones with subtle "Drag jobs here" text.

**Error States:** "Changes not saved" toast notification with a retry action if offline.

**Recommended CTA Hierarchy:** 1. Primary: "Add Job". 2. Secondary: "Filter/Sort".

### Job Detail

**Page Goal:** Serve as the single source of truth for a specific application.

**Target User Action:** Read past interview notes, view the job description, update compensation details.

**Layout Structure:** Split view. Left side (60%): Job meta-data, description, and raw notes. Right side (40%): Vertical activity timeline (status changes, logged interviews).

**Key Modules:** Header with editable status, Company info block, Role details block, Activity Timeline.

**Main Components:** Status Badge dropdown, Timeline Item, Editable Text Fields.

**Empty States:** "No activity logged yet" in the timeline with a prompt to log the first interaction.

**Error States:** "Failed to load job details" with a back button to the Job Board.

**Recommended CTA Hierarchy:** 1. Primary: "Log Activity/Interview". 2. Secondary: "Edit Job Details". 3. Tertiary: "Delete/Archive Job" (hidden in a meatball menu).

### Interview Review

**Page Goal:** Extract learnings from a recent interview and provide AI-driven actionable feedback.

**Target User Action:** Complete the structured memory-dump form and review the AI's analysis.

**Layout Structure:** Focused, centered single-column layout for data entry, expanding into a two-column layout once AI analysis is generated.

**Key Modules:** Memory dump form (Questions asked, My answers, Where I stumbled), AI Analysis output (Strengths, Weaknesses, Next Steps).

**Main Components:** Expanding Textareas, AI Insight Cards, Rating scales (e.g., 1-5 confidence score).

**Empty States:** Form placeholders offering examples: "e.g., They asked about my experience with React hooks..."

**Error States:** AI failure gracefully degrades to saving the raw notes with a "Retry AI Analysis" button.

**Recommended CTA Hierarchy:** 1. Primary: "Generate Insights" (post-entry). 2. Secondary: "Save Draft". 3. Tertiary: "Back to Job".

### Insights

**Page Goal:** Provide macro-level analytics to improve the user's overall job hunt strategy.

**Target User Action:** Identify weak pipeline stages and adjust application behavior.

**Layout Structure:** Grid layout of widgets.

**Key Modules:** Funnel metrics (Applied -> Interview -> Offer conversion rates), Weakness radar (e.g., Technical vs. Behavioral performance), AI Strategy Summary.

**Main Components:** Bar charts, Funnel charts, AI Insight Cards.

**Empty States:** Blurred chart graphics with "Complete 3 interviews to unlock insights".

**Error States:** "Not enough data" on specific granular widgets.

**Recommended CTA Hierarchy:** 1. Primary: "Review Weakest Area" (links to relevant past interviews). 2. Secondary: "Export Data".

---

## 5. Core Reusable Components

**Sidebar:** Fixed width (240px). Contains the logo, primary nav links with active state highlights, and a persistent "Add New" dropdown button.

**Topbar:** Breadcrumb navigation on the left, global search (Cmd+K) input in the center, notification bell on the right.

**Stat Card:** Plain white card, 1px border. Contains a small descriptive label (e.g., "Active Applications"), a large integer, and a small trend indicator (+2 this week).

**Job Card:** Used in Kanban. Displays company logo/favicon, Job Title, a Status Badge, and relative "last updated" time. Clean, draggable, minimal.

**Status Badge:** Pill-shaped. Uses semantic background colors with 10% opacity and text at 100% opacity (e.g., Green background/Dark green text for "Offer").

**Timeline Item:** A vertical line connecting nodes. Each node has a timestamp, an action title ("Technical Screen Completed"), and a small snippet of accompanying text.

**Interview Review Card:** Expands to show Q&A pairs. Visually separates the user's input (gray background) from the AI's feedback (subtle indigo background).

**AI Insight Card:** Highlighted by a sparkle icon. Contains a bolded key takeaway and a bulleted list of highly specific recommended actions.

**Charts / Tables / Filters / Modal / Drawer:** Tables use hover-row highlights. Modals use a 50% opacity dark overlay. Drawers slide in from the right for quick edits without losing page context.

---

## 6. UX Details

**Interaction Patterns:**

Hover states reveal secondary actions (like edit/delete icons) to keep the default view uncluttered. Use a global command palette (Cmd+K) to let power users jump between jobs or log interviews instantly.

**Filtering and Sorting Behavior:**

Job board filters should use faceted search (e.g., `Status: Interviewing` + `Role: Frontend`). Active filters appear as removable pills above the data set. Sorting should be a simple dropdown (Date added, Last modified, Company name).

**What Should Be Editable Inline:**

Pipeline statuses (via dropdowns on the Kanban board), quick job notes, and interview confidence scores. Do not force page reloads for simple metadata changes.

**What Should Open In Modal vs Full Page:**

- **Modal:** Quick-adding a job, confirming deletions, editing a single timeline entry.

- **Drawer (Right Slide-out):** Viewing quick details of a job from the main board without losing your place.

- **Full Page:** The Interview Review flow. This is a high-cognitive-load task requiring deep focus and maximum screen real estate.

**How to Reduce User Cognitive Load:**

Employ progressive disclosure. Ask for the bare minimum to create a job record (Company, Title). The AI should do the heavy lifting in parsing job descriptions or extracting interview themes so the user doesn't have to manually tag every skill.

---

## 7. Microcopy Style

**Tone of Voice:**

Encouraging, objective, and precise. Like a seasoned mentor. Never patronizing, and never artificially enthusiastic about rejections.

**Button Label Style:**

Strictly verb-led and specific. Use "Log Interview" instead of "Submit". Use "Generate Insights" instead of "Next". Use "Discard Notes" instead of "Cancel".

**Helper Text Style:**

Contextual and brevity-focused. Placed below inputs. Example: "Paste the raw job description here. We'll extract the core requirements automatically."

**AI Recommendation Phrasing Style:**

Collaborative and actionable, avoiding authoritarian language. Use phrasing like "Based on your notes, consider practicing..." or "You stumbled on the system design question; here is a framework to review." Do not use "You failed at..." or "You must..."







# OfferPilot MVP UI Specification

**Stack Context:** Next.js (App Router), Tailwind CSS, shadcn/ui, Recharts. **Design Ethos:** Clean, high signal-to-noise ratio, card-based, utility-first (Linear / Notion vibe). Light mode optimized.

## 1. Global Application Shell

Before diving into pages, the app shell sets the structural foundation.

- **Layout:** Persistent left Sidebar (240px wide on desktop) + Main Content Area (flex-1).

- **Navigation:** Sidebar contains Dashboard, Pipeline, Insights, and a bottom-anchored User Profile/Settings trigger.

- **Global Actions:** A persistent "Add Job" button at the top of the sidebar. `Cmd/Ctrl + K` triggers a global command palette.

- **Backgrounds:** Sidebar: `bg-slate-50`. Main Content: `bg-white`.

## 2. Page-by-Page Specifications

### Page 1: Dashboard (Home)

- **Goal:** Provide an immediate pulse check on the user's job hunt.

- **Desktop Layout:** * Top Row: 3-4 Stat Cards (grid-cols-4).
  
  - Bottom Row: 65% left column ("Up Next" & "Active Pipeline"), 35% right column ("Recent Activity" timeline).

- **Module Breakdown & Components:**
  
  - **Welcome Header:** `h1` greeting + dynamic date.
  
  - **Quick Stats:** shadcn `Card`. (e.g., Total Applications, Active Interviews, Rejections, Offers).
  
  - **Up Next:** shadcn `Card` containing a `Table` or `List` of interviews happening in the next 7 days.
  
  - **Recent Activity:** shadcn `ScrollArea` showing a mini vertical timeline.

- **Density & Hierarchy:** Low density. High emphasis on "Up Next" (larger font, subtle indigo border).

- **States:**
  
  - *Empty:* Large friendly illustration. "Your pipeline is empty. Add your first job to get started." CTA: Primary Button.
  
  - *Loading:* `Skeleton` cards matching the grid layout.

### Page 2: Job Board (Pipeline)

- **Goal:** The core CRM view for managing applications.

- **Desktop Layout:** Full-width. Header with integrated view toggle (Board/List). Content takes `h-[calc(100vh-header)]` to allow internal scrolling.

- **Module Breakdown & Components:**
  
  - **Controls:** shadcn `Tabs` (Board vs List), `Input` (Search), `DropdownMenu` (Filter by Role/Date).
  
  - **Kanban Board:** 5 vertical columns (`bg-slate-50/50`, `rounded-lg`). Columns: Wishlist, Applied, Interviewing, Offer, Rejected.
  
  - **Job Cards (Kanban):** shadcn `Card` (`cursor-grab`, `hover:shadow-sm`, `border-slate-200`). Contains Company Logo/Avatar, Role, `Badge` (Status), and relative time ("2d ago").
  
  - **Data Table (List):** shadcn `DataTable` (using TanStack Table). Columns: Company, Role, Status, Date Applied, Actions.

- **Density & Hierarchy:** Medium-High. Rely on white space and subtle borders, avoiding heavy drop shadows.

- **States:**
  
  - *Empty Drop Zone:* Dashed border, "Drag jobs here" text (`text-muted-foreground`).
  
  - *Success:* shadcn `Toast` on successful column drag-and-drop.

### Page 3: Job Detail Page

- **Goal:** Single source of truth for one specific application.

- **Desktop Layout:** Asymmetrical split view. Left side (65%) for context, Right side (35%) for tracking.

- **Module Breakdown & Components:**
  
  - **Header:** `Breadcrumb` (Pipeline / Acme Corp). Company Name (H1) + Role (H2). shadcn `Select` for changing status inline.
  
  - **Left Column (Context):** * shadcn `Tabs`: "Job Description" vs "My Notes".
    
    - Collapsible JD section if text exceeds 500px height.
  
  - **Right Column (Tracking):**
    
    - "Log Interview" primary button.
    
    - Vertical `Timeline` (Custom component using flexbox and left-borders) showing status changes and past interviews.

- **Density & Hierarchy:** Medium. Typography is critical here for reading long-form JDs. Use `prose prose-sm` from Tailwind Typography.

- **States:**
  
  - *Default:* Mock data populated.

### Page 4: Interview Review (Focus Mode)

- **Goal:** Frictionless memory dump and actionable AI feedback.

- **Desktop Layout:** Centered single column (`max-w-3xl`) for zero distractions. Once AI generates feedback, layout smoothly transitions to a 2-column view (Left: Notes, Right: AI Feedback).

- **Module Breakdown & Components:**
  
  - **Header:** "Review: Technical Screen at Acme Corp". Back button.
  
  - **Input Form:** shadcn `Textarea` (auto-resizing) for "Questions Asked", "My Answers", "Where I Stumbled".
  
  - **Self-Rating:** shadcn `Slider` (1-10 confidence).
  
  - **AI Insight Panel:** shadcn `Alert` or styled `Card` (`bg-indigo-50/50`) containing structured markdown output.

- **Density & Hierarchy:** Low density, ample line-height, optimized for typing.

- **States:**
  
  - *Empty:* Placeholders in textareas providing examples ("e.g., They asked about React hooks...").
  
  - *Loading:* AI generation state features a pulsing `Skeleton` block with a subtle "Analyzing interview..." spinner.

### Page 5: Insights

- **Goal:** Macro-level feedback on the user's performance.

- **Desktop Layout:** Grid layout (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).

- **Module Breakdown & Components:**
  
  - **Funnel Chart:** Full width top row. Applications -> Interviews -> Offers.
  
  - **Radar Chart:** Left bottom. Technical vs Behavioral vs System Design confidence.
  
  - **AI Strategy:** Right bottom. shadcn `Card` summarizing the biggest bottleneck ("You are getting interviews but failing at the technical stage. Focus on Leetcode Mediums.")

- **Chart Types (using shadcn/Recharts):** * *Funnel:* Built using a customized `BarChart` or horizontal stacked bar.
  
  - *Radar:* `RadarChart`.
  
  - *Pace:* `LineChart` showing applications sent per week.

- **Density & Hierarchy:** Medium. Charts should be clean, using brand colors (`indigo-500`, `emerald-500`, `slate-200`).

- **States:**
  
  - *Empty/Locked:* Charts are blurred (CSS `backdrop-blur` or `filter: blur(4px)`) overlaid with a `Lock` icon and text: "Log 3 more applications to unlock pipeline insights."

## 3. Interaction Routing (Drawers, Modals, Full Page)

To minimize cognitive load and keep users in "flow", adhere to these routing rules:

- **Drawer (shadcn `Sheet` - Right Side):**
  
  - **Quick Add Job:** Triggered from the Sidebar or Board. Allows user to paste a URL and add basic info without leaving the Kanban board.
  
  - **Job Quick View:** Clicking a Job Card on the board opens a drawer. It shows the status, next steps, and a link to "View Full Details".

- **Modal (shadcn `Dialog` - Centered):**
  
  - **Destructive Actions:** "Are you sure you want to delete this job?"
  
  - **Status Change Prompts:** If moving a job to "Offer", a small modal prompts for Salary/Deadline details.

- **Full Page Navigation:**
  
  - Navigating between main sidebar tabs.
  
  - Job Detail (when clicking "View Full Details" from a drawer).
  
  - Interview Review (Requires deep focus; no modals/drawers here).

## 4. Mobile Adaptation Principles

- **Navigation:** The left sidebar disappears, replaced by a top-nav with a hamburger menu triggering a left-aligned `Sheet`.

- **Kanban Board:** Horizontal scrolling for Kanban boards on mobile is terrible UX. On mobile, the Job Board automatically defaults to the **List View**, visually grouped by Status (e.g., "Interviewing (3)", "Applied (12)").

- **Layout Stacking:** All 2-column or 3-column grids stack vertically to a single column (`flex-col`, `w-full`).

- **Forms:** Bottom-sticky action bars (`fixed bottom-0 w-full`) for form submissions (like "Save Interview") so the user doesn't have to scroll back up.

## 5. Collapsible Modules

To keep the UI feeling "Linear-esque" and uncluttered:

1. **Job Board Filters:** Toggled via a "Filter" button, expanding a secondary toolbar just below the header.

2. **Long Job Descriptions:** On the Job Detail page, JDs taller than 400px are clamped with a `bg-gradient-to-t` fade and a "Read full description" toggle.

3. **Raw Notes post-AI:** On the Interview Review page, once the AI has generated insights, the user's raw memory dump collapses into an Accordion (shadcn `Accordion`) to prioritize the AI's actionable feedback.

## 6. Design Handoff (Developer Guide)

**Color Tokens (Tailwind config):**

```
colors: {
  background: "#F9FAFB", // app background
  surface: "#FFFFFF",    // cards, modals
  primary: "#4F46E5",    // indigo-600
  "primary-hover": "#4338CA", // indigo-700
  success: "#10B981",    // emerald-500
  warning: "#F59E0B",    // amber-500
  destructive: "#EF4444",// rose-500
  border: "#E5E7EB",     // slate-200
  muted: "#F3F4F6",      // slate-100
}
```

**Typography Scale (Inter / Geist):**

- `H1`: `text-2xl font-semibold tracking-tight`

- `H2`: `text-lg font-medium`

- `Body`: `text-sm text-slate-700`

- `Muted`: `text-sm text-slate-500`

- `Micro`: `text-xs font-medium uppercase tracking-wider text-slate-500`

**Component Mapping (shadcn/ui CLI commands to run):**

- `npx shadcn-ui@latest add button card badge sheet dialog tabs select table scroll-area textarea slider toast accordion skeleton`

**Shadow & Border Ethos:**

- **Rule:** Use borders for structure, shadows for elevation.

- Standard Cards: `border border-slate-200 shadow-none rounded-lg bg-white`.

- Floating Elements (Dropdowns, Dialogs): `border border-slate-200 shadow-lg rounded-xl bg-white`.





# OfferPilot UI/UX Specification

## 1. Dashboard Screen Spec

**Layout:** 12-column grid. Left main content area (8 cols) + Right sidebar/copilot area (4 cols). **Top Margin:** `pt-8` to give breathing room from the top navigation/header.

**Module Breakdown:**

1. **Header (Full Width):**
   
   - Greeting: "Good morning, Alex." (`text-2xl font-semibold text-gray-900`)
   
   - Subtitle: "Here is your pipeline status for the week of Oct 24." (`text-sm text-gray-500`)

2. **Stats Row (Full Width - 4 Cards):**
   
   - Cards with a 1px border (`border-gray-200`), white background, no shadow.

3. **Left Column (Main Focus - 8 cols):**
   
   - **Weekly Action Items:** A list of urgent tasks (follow-ups, upcoming interviews).
   
   - **Ongoing Opportunities:** A mini-table of jobs currently in the "Interviewing" stage.

4. **Right Column (Copilot & Reviews - 4 cols):**
   
   - **AI Copilot Insights:** A dedicated highlighted card (`bg-indigo-50/30 border-indigo-100`) providing a strategic next step.
   
   - **Recent Interview Review:** A summary card of the most recently logged interview.

## 2. Job Board Screen Spec

**Layout:** Full-width container, designed to maximize horizontal real estate. Hides the main app sidebar on smaller screens or allows it to be collapsed.

**Module Breakdown:**

1. **Board Header (Sticky top):**
   
   - Left: Page Title ("Pipeline") + Job Count ("24 active").
   
   - Right:
     
     - Search Input (with `Cmd+F` shortcut hint).
     
     - Filter Dropdown (Icon + "Filter").
     
     - View Toggle (Segmented control: [ Kanban Icon | List Icon ]).
     
     - Primary CTA: "Add Job" (`bg-indigo-600 text-white`).

2. **Kanban Mode (Default View):**
   
   - Horizontal scroll container.
   
   - 5 Columns (`bg-gray-50 rounded-lg p-2 min-w-[300px]`): Wishlist, Applied, Interviewing, Offer, Rejected.
   
   - Column Header: Status Name + Job Count + subtle "+" icon to quick-add directly to that column.

3. **List Mode (Alternative View):**
   
   - A full-width data table featuring row-hover states (`hover:bg-gray-50`).

4. **Interaction - Status Update & Quick Add:**
   
   - *Kanban:* Drag and drop cards between columns.
   
   - *List:* Clicking the status badge opens a standard `Select` dropdown to change status instantly.
   
   - *Quick Add:* Pressing `C` or clicking "Add Job" opens a right-side Drawer (not a modal) to paste a URL and parse job details without losing context of the board.

## 3. Visual Hierarchy Explanation

To achieve the "Linear/Notion" feel, the hierarchy relies on typography and whitespace rather than heavy containers or shadows.

- **Level 1 (Highest): Primary Actions & Data Points.** The "Add Job" button (solid indigo) and the large integer numbers in the Stats Row. These draw the eye immediately.

- **Level 2 (Secondary): Navigation & Module Titles.** Section headers (e.g., "Weekly Action Items", column names in Kanban) use a sturdy, medium-weight font (`text-sm font-medium text-gray-900`), grounding the page structure.

- **Level 3 (Tertiary): Metadata & Context.** Timestamps, company names, and helper text use muted grays (`text-gray-500 text-xs`).

- **Color as Status, Not Decoration:** The UI is predominantly monochromatic (white, grays, black). Color is *only* injected to communicate state (Green = Offer, Red = Rejected, Indigo = Action/AI).

## 4. Exact Card and Table Content Recommendation

**Job Card (Kanban View):**

- **Top Row:** Company Favicon/Logo (20x20px) + Company Name (`text-xs text-gray-500`).

- **Second Row:** Job Title (`text-sm font-medium text-gray-900`, truncated to 1 line).

- **Third Row:** Status Badge (e.g., "Round 1 Tech").

- **Bottom Row (Footer):** Time since last update (e.g., "Updated 2d ago") + Avatar of recruiter (if available) OR an icon indicating an upcoming interview date.

**List View Table Columns:**

1. **Company:** Logo + Name (Sticky left column).

2. **Role:** Job Title.

3. **Status:** Interactive Status Badge.

4. **Date Applied:** `MM/DD/YYYY`.

5. **Next Action:** AI-generated or user-set prompt (e.g., "Follow up on Friday", "Tech screen tomorrow").

6. **Actions:** `...` Meatball menu (Edit, Delete, Archive).

**Weekly Action Item Card (Dashboard):**

- **Checkbox:** Circular, custom hover state.

- **Title:** "Follow up with Stripe Recruiter"

- **Context:** "It's been 5 days since your final round."

- **Action Button:** Small, ghost button "Draft Email".

## 5. Recommended CTA Placement

- **Global "Add Job":** Top right of the Job Board header. It must be accessible without scrolling.

- **"Log Interview":** Placed contextually *inside* the "Ongoing Opportunities" table on the Dashboard next to any job in the "Interviewing" stage. Also available inside the Job Detail drawer.

- **AI Insight CTA:** At the bottom of the AI Copilot card on the Dashboard. Example: "Review Weaknesses" (takes them to the Insights page).

- **Empty State CTAs:** Placed dead-center of the empty container, styled as a secondary button (`bg-white border-gray-200 text-gray-900 shadow-sm`).

## 6. Suggested Empty State Copy

- **Dashboard (No active jobs):**
  
  - *Illustration:* A simple, wireframe-style magnifying glass over a resume.
  
  - *Header:* "Your pipeline is a blank slate."
  
  - *Subtext:* "Add your first target role to start tracking your progress, logging interviews, and getting AI feedback."
  
  - *CTA:* "Add your first job"

- **Job Board (Empty Kanban Column, e.g., 'Offers'):**
  
  - *Subtext:* "No offers yet. Keep pushing, you'll drag a card here soon." (A bit of encouragement tailored to the column).

- **Dashboard (No Action Items):**
  
  - *Subtext:* "You're all caught up. No pending follow-ups or upcoming interviews."

## 7. Suggested Status Colors and Badge Rules

Badges use a highly legible, low-opacity background with a darker text color. Never use fully saturated background colors for badges.

- **Wishlist / Draft:** `bg-gray-100 text-gray-700 border-gray-200` (Neutral, inactive).

- **Applied:** `bg-blue-50 text-blue-700 border-blue-200` (In progress, standard).

- **Interviewing:** `bg-purple-50 text-purple-700 border-purple-200` (High momentum, active).

- **Offer:** `bg-emerald-50 text-emerald-700 border-emerald-200` (Success, completion).

- **Rejected:** `bg-rose-50 text-rose-700 border-rose-200` (Terminal, needs review).

- **Archived / Ghosted:** `bg-slate-100 text-slate-500 border-slate-200` (Terminal, inactive).

*Rule:* Status badges should always be accompanied by a subtle icon (e.g., a checkmark for Offer, a clock for Applied) to ensure accessibility for colorblind users.

## 8. Design Rationale for Each Major Section

- **Dashboard - "Split View" Layout:** The 65/35 split respects cognitive load. The left side handles *what is happening* (logistics, tracking, immediate to-dos). The right side handles *how to improve* (AI insights, interview post-mortems). This physical separation mirrors the product's dual value proposition (CRM + Copilot).

- **Job Board - Header Controls:** By placing Search, Filter, and View toggles on a single horizontal plane above the board, we preserve maximum vertical space for the Kanban columns. This prevents the user from feeling "boxed in" when managing 30+ applications.

- **Job Board - Kanban vs. List:** Students applying to 100+ roles need the List view for bulk updates and density. Students applying to 5 highly-targeted roles need the Kanban view for visual progression. Forcing only one alienates half the user base.

- **Drawer vs. Modal for "Quick Add":** Using a right-side sliding drawer for adding/editing a job maintains the user's visual context of the board. A center modal blocks the screen and feels like a heavy interruption. A drawer feels like slipping a piece of paper in and out of a folder.




