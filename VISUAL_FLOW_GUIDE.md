# Connection Request Feature - Visual Flow

## 🎯 User Journey Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER A (Sender)                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Browse Dashboard│
                    │  or Top Matches  │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Click User Card  │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  UserSidebar     │
                    │     Opens        │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Click "Connect"  │
                    │     Button       │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ ConnectionDialog │
                    │     Opens        │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Write Message   │
                    │   (max 500ch)    │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Click "Send      │
                    │   Request"       │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Toast Success   │
                    │ Button → "Sent"  │
                    └──────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SUPABASE DATABASE                           │
│  connections table: status = 'pending'                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        USER B (Receiver)                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Bell Icon (🔔)  │
                    │  Shows Badge: 1  │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Click Bell Icon │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │   Dropdown Menu  │
                    │ Shows Pending    │
                    │   Requests       │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Click on Request │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ConnectionRequest │
                    │   Modal Opens    │
                    └──────────────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
            ┌──────────────┐    ┌──────────────┐
            │    ACCEPT    │    │   DECLINE    │
            │   (Green)    │    │    (Red)     │
            └──────────────┘    └──────────────┘
                    │                   │
                    ▼                   ▼
            ┌──────────────┐    ┌──────────────┐
            │status =      │    │status =      │
            │'accepted'    │    │'rejected'    │
            └──────────────┘    └──────────────┘
                    │                   │
                    ▼                   ▼
            ┌──────────────┐    ┌──────────────┐
            │Toast: "You   │    │Toast: Request│
            │are now       │    │  Declined    │
            │connected!"   │    │              │
            └──────────────┘    └──────────────┘
                    │                   │
                    └─────────┬─────────┘
                              ▼
                    ┌──────────────────┐
                    │ Badge Count: 0   │
                    │  (if no more     │
                    │   requests)      │
                    └──────────────────┘
```

## 📱 UI Components Hierarchy

```
App Layout
├── Navbar
│   ├── NotificationsDropdown (Bell Icon)
│   │   └── Dropdown Menu
│   │       └── Request List Items
│   └── ConnectionRequestModal
│       ├── Sender Profile
│       ├── Message Display
│       └── Accept/Decline Buttons
│
└── Dashboard/Matches Page
    └── User Cards
        └── UserSidebar
            ├── User Profile Info
            ├── Connect Button
            └── ConnectionDialog
                ├── Message Textarea
                └── Send/Cancel Buttons
```

## 🔄 State Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    COMPONENT STATE                           │
└──────────────────────────────────────────────────────────────┘

UserSidebar Component:
├── dialogOpen: boolean
├── connectionStatus: { exists, status }
└── isCheckingConnection: boolean

Navbar Component:
├── pendingRequests: ConnectionWithUser[]
├── selectedRequest: ConnectionWithUser | null
└── modalOpen: boolean

ConnectionDialog Component:
├── message: string
└── isLoading: boolean

ConnectionRequestModal Component:
├── isAccepting: boolean
└── isRejecting: boolean
```

## 🗄️ Database States

```
Connection Status Flow:

NULL (no connection)
    │
    ▼
PENDING (request sent)
    │
    ├──────────┬──────────┐
    ▼          ▼          ▼
ACCEPTED   REJECTED   (still PENDING)
```

## 🎨 Button States

```
Connect Button States:

┌─────────────────────────────────────────────────────────┐
│ "Connect"           │ Green outline │ Enabled          │
├─────────────────────────────────────────────────────────┤
│ "Request Sent"      │ Gray          │ Disabled         │
├─────────────────────────────────────────────────────────┤
│ "Connected"         │ Green filled  │ Disabled         │
├─────────────────────────────────────────────────────────┤
│ (Your own profile)  │ Gray          │ Disabled         │
└─────────────────────────────────────────────────────────┘
```

## 🔔 Notification Badge

```
Bell Icon States:

┌─────────────────────────────────────────────────────────┐
│ No Badge            │ 0 pending requests                │
├─────────────────────────────────────────────────────────┤
│ Badge: "1"          │ 1 pending request                 │
├─────────────────────────────────────────────────────────┤
│ Badge: "5"          │ 5 pending requests                │
├─────────────────────────────────────────────────────────┤
│ Badge: "9+"         │ 9 or more pending requests        │
└─────────────────────────────────────────────────────────┘
```

## 🎭 User Interactions

### Interaction 1: Sending a Connection Request

```
Click Connect → Dialog Opens → Type Message → Click Send
     ↓              ↓              ↓              ↓
  Button     Input Focus    Character      Loading
  Click      on Textarea     Counter       Spinner
```

### Interaction 2: Viewing Notifications

```
See Badge → Click Bell → View List → Click Request
    ↓           ↓           ↓            ↓
  Red Dot   Dropdown    Scrollable    Modal
  Appears    Opens      Request       Opens
                        List
```

### Interaction 3: Responding to Request

```
Read Message → Decide → Click Button → See Result
      ↓          ↓           ↓            ↓
   Full      Accept/     Loading       Toast +
  Profile    Reject      Spinner       Update
  Display     Choice
```

## 🔁 Auto-Update Cycle

```
┌─────────────────────────────────────────────────┐
│                                                 │
│   Navbar Component Mounted                     │
│           │                                     │
│           ▼                                     │
│   Fetch Pending Requests                       │
│           │                                     │
│           ▼                                     │
│   Update Badge & List                          │
│           │                                     │
│           ▼                                     │
│   Wait 30 seconds ────────────────────────┐   │
│           │                                │   │
│           └────────────────────────────────┘   │
│                                                 │
└─────────────────────────────────────────────────┘
```

## 🎯 Error Handling Flow

```
User Action
    │
    ▼
Try Server Action
    │
    ├─── Success ──→ Toast Success ──→ Update UI
    │
    └─── Error ────→ Toast Error ────→ Keep UI State
```

## 📊 Data Flow

```
Component (Client)
      │
      ▼
Server Action
      │
      ▼
Supabase Query
      │
      ▼
Database Update
      │
      ▼
Revalidate Cache
      │
      ▼
Return Result
      │
      ▼
Update Component State
      │
      ▼
Show Toast Notification
```

## 🎬 Animation Flow

```
Dialog/Modal Opening:
Scale: 0.95 → 1.0
Opacity: 0 → 1
Duration: 200ms

Toast Notification:
Slide In → Show 4s → Slide Out
From: Bottom Right
```

## 🛡️ Validation Checks

```
Before Sending Request:
├── Is user logged in? ✓
├── Is message not empty? ✓
├── Is receiver not self? ✓
├── Does connection already exist? ✓
└── Is message under 500 chars? ✓

All Pass → Send Request
Any Fail → Show Error Toast
```

This visual guide helps understand the complete flow of the connection request feature!
