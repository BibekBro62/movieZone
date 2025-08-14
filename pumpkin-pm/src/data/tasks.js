// Static Tasks dataset
// TODO: Replace this static data fetch with API call to Django backend
export const tasks = [
  {
    id: 't-201',
    title: 'Audit current site',
    description: 'Accessibility, SEO, performance baseline.',
    status: 'todo',
    priority: 'high',
    assigneeId: 'u-1',
    projectId: 'p-101',
    dueDate: '2025-08-20',
    createdAt: '2025-06-01T10:00:00Z',
    updatedAt: '2025-08-10T12:00:00Z',
    comments: 4
  },
  { id: 't-202', title: 'Design new homepage', description: 'Hero, nav, and footer.', status: 'in_progress', priority: 'medium', assigneeId: 'u-2', projectId: 'p-101', dueDate: '2025-09-05', createdAt: '2025-06-10T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 2 },
  { id: 't-203', title: 'Implement header', description: 'Responsive header with nav.', status: 'todo', priority: 'low', assigneeId: 'u-3', projectId: 'p-101', dueDate: '2025-09-12', createdAt: '2025-06-15T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 0 },
  { id: 't-204', title: 'Add lighthouse CI', description: 'Setup CI thresholds.', status: 'completed', priority: 'medium', assigneeId: 'u-1', projectId: 'p-101', dueDate: '2025-08-01', createdAt: '2025-06-22T10:00:00Z', updatedAt: '2025-08-01T12:00:00Z', comments: 3 },
  { id: 't-205', title: 'Auth flow', description: 'Email + OAuth', status: 'in_progress', priority: 'high', assigneeId: 'u-4', projectId: 'p-102', dueDate: '2025-09-20', createdAt: '2025-05-28T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 5 },
  { id: 't-206', title: 'Task list UI', description: 'List and detail views', status: 'todo', priority: 'medium', assigneeId: 'u-5', projectId: 'p-102', dueDate: '2025-10-01', createdAt: '2025-05-30T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 1 },
  { id: 't-207', title: 'Push notifications', description: 'FCM and APNS', status: 'todo', priority: 'low', assigneeId: 'u-2', projectId: 'p-102', dueDate: '2025-10-10', createdAt: '2025-06-01T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 0 },
  { id: 't-208', title: 'Kafka consumer', description: 'Consume events for ETL', status: 'in_progress', priority: 'high', assigneeId: 'u-6', projectId: 'p-103', dueDate: '2025-08-22', createdAt: '2025-04-15T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 3 },
  { id: 't-209', title: 'Athena views', description: 'Precompute aggregates', status: 'todo', priority: 'medium', assigneeId: 'u-7', projectId: 'p-103', dueDate: '2025-08-24', createdAt: '2025-04-20T10:00:00Z', updatedAt: '2025-08-10T12:00:00Z', comments: 1 },
  { id: 't-210', title: 'Stripe integration', description: 'Subscriptions, invoices', status: 'todo', priority: 'high', assigneeId: 'u-8', projectId: 'p-104', dueDate: '2025-11-10', createdAt: '2025-03-10T10:00:00Z', updatedAt: '2025-07-20T12:00:00Z', comments: 2 },
  { id: 't-211', title: 'SSO (SAML)', description: 'Okta and Azure AD', status: 'todo', priority: 'high', assigneeId: 'u-9', projectId: 'p-104', dueDate: '2025-11-20', createdAt: '2025-03-21T10:00:00Z', updatedAt: '2025-07-20T12:00:00Z', comments: 4 },
  { id: 't-212', title: 'Journey builder', description: 'Email + SMS flows', status: 'completed', priority: 'medium', assigneeId: 'u-10', projectId: 'p-105', dueDate: '2025-07-05', createdAt: '2025-02-10T10:00:00Z', updatedAt: '2025-07-05T12:00:00Z', comments: 2 },
]