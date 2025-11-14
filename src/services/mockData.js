// Use let instead of const so we can modify the array
export let mockBugs = [
  {
    bugId: '1',
    title: 'Login button not working',
    description: 'The login button on the home page does not respond when clicked.',
    status: 'open',
    priority: 'high',
    assignedTo: 'Unassigned',
    createdBy: 'tester1',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    bugId: '2',
    title: 'Mobile view broken',
    description: 'The dashboard layout breaks on mobile devices below 768px width.',
    status: 'in-progress',
    priority: 'medium',
    assignedTo: 'developer1',
    createdBy: 'tester2',
    createdAt: '2024-01-14T14:20:00Z'
  },
  {
    bugId: '3',
    title: 'API timeout issue',
    description: 'GET /users endpoint times out after 30 seconds with large datasets.',
    status: 'closed',
    priority: 'critical',
    assignedTo: 'developer2',
    createdBy: 'tester1',
    createdAt: '2024-01-13T09:15:00Z'
  },
  {
    bugId: '4',
    title: 'Typography consistency',
    description: 'Font sizes and weights are inconsistent across different pages.',
    status: 'open',
    priority: 'low',
    assignedTo: 'Unassigned',
    createdBy: 'tester3',
    createdAt: '2024-01-15T16:45:00Z'
  }
];

export const mockUsers = {
  'developer1': { name: 'Sarah Developer', role: 'developer' },
  'developer2': { name: 'Mike Coder', role: 'developer' },
  'developer3': { name: 'Alex Programmer', role: 'developer' }
};