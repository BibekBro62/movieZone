// Static Projects dataset
// TODO: Replace this static data fetch with API call to Django backend
export const projects = [
  {
    id: 'p-101',
    title: 'Website Redesign',
    description: 'Revamp marketing site with new branding and accessibility improvements.',
    status: 'Active',
    progress: 62,
    deadline: '2025-09-30',
    createdAt: '2025-06-01T10:00:00Z',
    updatedAt: '2025-08-10T12:00:00Z',
    teamMemberIds: ['u-1', 'u-2', 'u-3'],
    taskIds: ['t-201','t-202','t-203','t-204'],
    tags: ['UX','Frontend']
  },
  {
    id: 'p-102',
    title: 'Mobile App MVP',
    description: 'Build MVP for iOS and Android with core task features.',
    status: 'Active',
    progress: 40,
    deadline: '2025-10-15',
    createdAt: '2025-05-20T08:15:00Z',
    updatedAt: '2025-08-12T09:30:00Z',
    teamMemberIds: ['u-2','u-4','u-5'],
    taskIds: ['t-205','t-206','t-207'],
    tags: ['Mobile','API']
  },
  {
    id: 'p-103',
    title: 'Data Pipeline',
    description: 'Implement ETL pipeline and analytics dashboards.',
    status: 'In Review',
    progress: 85,
    deadline: '2025-08-25',
    createdAt: '2025-04-12T16:45:00Z',
    updatedAt: '2025-08-13T10:00:00Z',
    teamMemberIds: ['u-6','u-7'],
    taskIds: ['t-208','t-209'],
    tags: ['Data','Infra']
  },
  {
    id: 'p-104',
    title: 'Customer Portal',
    description: 'Self-service portal with SSO and billing integration.',
    status: 'On Hold',
    progress: 25,
    deadline: '2025-12-01',
    createdAt: '2025-03-05T12:30:00Z',
    updatedAt: '2025-07-20T09:00:00Z',
    teamMemberIds: ['u-1','u-8','u-9'],
    taskIds: ['t-210','t-211'],
    tags: ['BFF','Auth']
  },
  {
    id: 'p-105',
    title: 'Marketing Automation',
    description: 'Automate lead scoring and email campaigns.',
    status: 'Completed',
    progress: 100,
    deadline: '2025-07-12',
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-07-12T17:00:00Z',
    teamMemberIds: ['u-10'],
    taskIds: ['t-212'],
    tags: ['MarTech']
  },
]