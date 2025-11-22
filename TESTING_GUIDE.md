# Quick Start & Testing Guide

## Getting Started

The connection request feature is now fully implemented. Here's how to test it:

## Prerequisites

Make sure the development server is running:

```bash
bun run dev
```

## Testing the Feature

### 1. Send a Connection Request

1. Navigate to `/dashboard` or `/matches`
2. Click on any user card to open their profile sidebar
3. Click the **"Connect"** button
4. A dialog will appear asking you to write a message
5. Write a friendly introduction message
6. Click **"Send Request"**
7. You should see a success toast notification
8. The button will change to **"Request Sent"** and be disabled

### 2. View Pending Requests

1. Look for the bell icon (🔔) in the top navbar
2. If you have pending requests, you'll see a red badge with a number
3. Click the bell icon to open the dropdown
4. You'll see a list of all pending connection requests with:
   - Sender's profile picture
   - Name, major, and year
   - Message preview

### 3. Accept or Reject a Request

1. Click on any request in the dropdown
2. A modal will open showing:
   - Full sender profile information
   - Complete message
   - Timestamp
3. Choose an action:
   - Click **"Accept Connection"** to connect
   - Click **"Decline"** to reject the request
4. You'll see a confirmation toast
5. The request will be removed from the list
6. The badge count will update automatically

## Feature Highlights

### Duplicate Prevention

- You cannot send a connection request to someone you've already sent a request to
- The system checks both directions (sent and received)
- The UNIQUE constraint at the database level prevents duplicates

### Status Indicators

The Connect button shows different states:

- **"Connect"** - No connection exists
- **"Request Sent"** - You've sent a pending request
- **"Connected"** - Connection is accepted
- Button is disabled if connection exists or if you're viewing your own profile

### Real-time Updates

- Notifications auto-refresh every 30 seconds
- Connection status updates immediately after actions
- Badge count updates automatically

### UI Features

- Toast notifications for all actions (success/error)
- Loading states during API calls
- Responsive design works on mobile and desktop
- Smooth animations and transitions

## Testing Scenarios

### Scenario 1: Basic Connection Flow

1. User A sends request to User B
2. User B receives notification
3. User B accepts request
4. Both users are now connected

### Scenario 2: Rejection Flow

1. User A sends request to User C
2. User C receives notification
3. User C declines request
4. Request is marked as rejected

### Scenario 3: Duplicate Prevention

1. User A sends request to User D
2. User A tries to send another request to User D
3. System prevents duplicate request
4. Error toast appears

### Scenario 4: Self-Connection Prevention

1. User A views their own profile
2. Connect button is disabled
3. Cannot send request to self

## Troubleshooting

### No notifications appearing?

- Make sure you're signed in with Clerk
- Check that the `connections` table exists in Supabase
- Verify Supabase environment variables are set correctly

### Connection request not sending?

- Check browser console for errors
- Verify you're not trying to connect with yourself
- Ensure no existing connection exists

### Badge count not updating?

- The system polls every 30 seconds
- Try refreshing the page manually
- Check network tab for API errors

## API Endpoints (Server Actions)

All connection operations use Next.js Server Actions:

- `sendConnectionRequest(senderId, receiverId, message)`
- `getPendingConnectionRequests(userId)`
- `acceptConnectionRequest(connectionId)`
- `rejectConnectionRequest(connectionId)`
- `checkConnectionStatus(userId1, userId2)`

## Database Queries

You can check connections directly in Supabase:

```sql
-- View all pending requests
SELECT * FROM connections WHERE status = 'pending';

-- View all accepted connections
SELECT * FROM connections WHERE status = 'accepted';

-- View requests for a specific user
SELECT * FROM connections WHERE receiver_id = 'user-uuid-here';
```

## Component Hierarchy

```
App
└── Navbar (with NotificationsDropdown)
    └── ConnectionRequestModal

Dashboard/Matches
└── UserSidebar
    └── ConnectionDialog
```

## Next Steps

After testing, you might want to:

1. Add real-time subscriptions with Supabase
2. Implement email notifications
3. Add a "My Connections" page to view all connections
4. Add messaging between connected users
5. Implement connection suggestions
