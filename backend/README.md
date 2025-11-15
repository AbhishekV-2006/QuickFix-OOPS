### Available Endpoints:

**Authentication:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

**Complaints:**
- `POST /api/complaints` - Create complaint (Student)
- `GET /api/complaints` - Get user's complaints (Protected)
- `GET /api/complaints/:id` - Get complaint details
- `PUT /api/complaints/:id/status` - Update status (Worker)
- `POST /api/complaints/:id/feedback` - Submit feedback (Student)
- `DELETE /api/complaints/:id` - Cancel complaint

**Messages:**
- `POST /api/messages` - Send message
- `GET /api/messages/:complaintId` - Get message history
- `PUT /api/messages/:messageId/read` - Mark as read

**Users:**
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/profile/avatar` - Upload avatar
- `PUT /api/users/availability` - Update availability (Worker)

**Admin:**
- `GET /api/admin/dashboard` - Get statistics
- `GET /api/admin/complaints` - Get all complaints
- `PUT /api/admin/complaints/:id/reassign` - Reassign complaint
- `GET /api/admin/workers` - Get all workers
- `PUT /api/admin/workers/:id/verify` - Verify worker
- `DELETE /api/admin/workers/:id` - Delete worker

