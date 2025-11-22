# Connection Request Feature - Implementation Guide

## Overview

This document describes the connection request feature implementation for the BullsConnect application. Users can send, receive, accept, and reject connection requests with a full reactive UI.

## Features Implemented

### 1. **Send Connection Requests**

- Users can click "Connect" on any user profile in the UserSidebar
- Opens a dialog to write a personalized message (up to 500 characters)
- Prevents duplicate requests (checks existing connections)
- Prevents users from connecting with themselves
- Shows current connection status (Pending, Connected)

### 2. **Receive & View Requests**

- Bell icon in the Navbar shows pending connection request count
- Red badge indicates number of pending requests
- Dropdown shows all pending requests with:
  - Sender's profile picture
  - Sender's name, major, and year
  - Preview of the message
- Click on a request to view full details

### 3. **Accept/Reject Requests**

- Modal shows full sender profile information
- Displays complete message from sender
- Two action buttons:
  - **Accept**: Updates status to 'accepted', creates connection
  - **Decline**: Updates status to 'rejected'
- Loading states during API calls
- Toast notifications for success/error

### 4. **Reactive Updates**

- Connection status updates immediately after actions
- Pending request count updates automatically
- Polls for new requests every 30 seconds
- Manual refresh on accept/reject

## File Structure

```
app/
  actions/
    connections.ts          # Server actions for CRUD operations

components/
  ConnectionDialog.tsx      # Dialog for sending connection requests
  ConnectionRequestModal.tsx # Modal for accepting/rejecting requests
  NotificationsDropdown.tsx # Dropdown showing pending requests
  Navbar.tsx               # Updated with notifications bell
  UserSidebar.tsx          # Updated with Connect button
  ui/
    dialog.tsx             # Shadcn dialog component
    dropdown-menu.tsx      # Shadcn dropdown component
    avatar.tsx             # Shadcn avatar component
    textarea.tsx           # Shadcn textarea component

lib/
  supabase.ts              # Added Connection types
```

## Database Schema

The `connections` table is already created with:

```sql
CREATE TABLE connections (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status text NOT NULL DEFAULT 'pending',
    message text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    UNIQUE(sender_id, receiver_id)
);
```

## TypeScript Types

### Connection Type

```typescript
export type Connection = {
  id: string;
  sender_id: string;
  receiver_id: string;
  status: "pending" | "accepted" | "rejected";
  message: string | null;
  created_at: string;
  updated_at: string;
};

export type ConnectionWithUser = Connection & {
  sender?: User;
  receiver?: User;
};
```

## Server Actions

Located in `app/actions/connections.ts`:

1. **sendConnectionRequest(senderId, receiverId, message)**

   - Creates a new connection request
   - Checks for duplicates
   - Returns success/error

2. **getPendingConnectionRequests(userId)**

   - Fetches all pending requests for a user
   - Includes sender profile information
   - Ordered by creation date

3. **getAcceptedConnections(userId)**

   - Fetches all accepted connections
   - Includes both sender and receiver info

4. **acceptConnectionRequest(connectionId)**

   - Updates status to 'accepted'
   - Revalidates cache

5. **rejectConnectionRequest(connectionId)**

   - Updates status to 'rejected'
   - Revalidates cache

6. **checkConnectionStatus(userId1, userId2)**
   - Checks if connection exists between two users
   - Returns status if exists

## Component Usage

### UserSidebar

```tsx
// The UserSidebar now includes:
// - Connection status checking
// - Connect button with dynamic state
// - ConnectionDialog integration
<UserSidebar user={selectedUser} onClose={() => setSelectedUser(null)} />
```

### Navbar

```tsx
// The Navbar now includes:
// - NotificationsDropdown with pending requests
// - ConnectionRequestModal for handling requests
// - Auto-polling for new requests (every 30s)
<Navbar />
```

### ConnectionDialog

```tsx
<ConnectionDialog
  open={dialogOpen}
  onOpenChange={setDialogOpen}
  senderId={currentUser.id}
  receiverId={user.id}
  receiverName={user.name}
  onSuccess={handleConnectionSuccess}
/>
```

### NotificationsDropdown

```tsx
<NotificationsDropdown
  requests={pendingRequests}
  onRequestClick={handleRequestClick}
/>
```

### ConnectionRequestModal

```tsx
<ConnectionRequestModal
  request={selectedRequest}
  open={modalOpen}
  onOpenChange={setModalOpen}
  onUpdate={handleModalUpdate}
/>
```

## User Flow

### Sending a Connection Request

1. User browses profiles in the dashboard
2. Clicks on a user to open the UserSidebar
3. Clicks "Connect" button
4. ConnectionDialog opens
5. User writes a friendly message
6. Clicks "Send Request"
7. Request is created with status 'pending'
8. Toast notification confirms success
9. Button changes to "Request Sent" (disabled)

### Receiving a Connection Request

1. Bell icon shows notification badge with count
2. User clicks bell to open dropdown
3. Sees list of pending requests
4. Clicks on a request
5. ConnectionRequestModal opens with full details
6. User can:
   - **Accept**: Creates connection, shows success toast
   - **Decline**: Rejects request, shows confirmation toast
7. Modal closes, request removed from list
8. Badge count updates automatically

## Error Handling

- Duplicate request prevention at database level (UNIQUE constraint)
- Client-side checks before sending requests
- Error messages via toast notifications
- Loading states prevent multiple submissions
- Graceful error handling in all server actions

## Future Enhancements

Potential improvements:

- Real-time updates using Supabase subscriptions
- Email notifications for new requests
- Connection request expiration
- Ability to withdraw sent requests
- Block/report functionality
- Connection suggestions based on mutual friends

## Testing Checklist

- [ ] Send connection request with message
- [ ] Verify duplicate request prevention
- [ ] Check notification badge appears
- [ ] View pending requests in dropdown
- [ ] Accept connection request
- [ ] Reject connection request
- [ ] Verify UI updates reactively
- [ ] Test toast notifications
- [ ] Check connection status in UserSidebar
- [ ] Verify polling for new requests

## Dependencies

All required Shadcn UI components installed:

- `dialog`
- `dropdown-menu`
- `avatar`
- `textarea`
- `button`
- `badge`
- `sonner` (for toast notifications)

## Notes

- Uses Clerk for authentication (user.id)
- Uses Supabase for database operations
- Built with Next.js App Router and Server Actions
- Fully TypeScript typed
- Responsive design with Tailwind CSS
- USF green theme (#006747)
