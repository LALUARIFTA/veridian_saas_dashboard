export const demoData = {
  selectedView: 'agents',
  maintenanceFilter: 'all',
  propertyFilter: 'ALL',
  activeApprovalId: 1042,
  guardrails: {
    disclose: true,
    quiet: true
  },
  clearedApprovals: [
    { id: 991, title: 'Approved standard $120 lock battery replacement', time: '14m ago', category: 'Maintenance' },
    { id: 990, title: 'Sent Automated Tour Reminder to Maya Chen', time: '28m ago', category: 'Leasing' },
    { id: 989, title: 'Issued monthly financial report to Elena Vance', time: '45m ago', category: 'Owners' }
  ],
  workOrders: [
    { id: 1, title: 'No heat in a bedroom', property: 'Riverside Commons · 4', priority: 'Emergency', status: 'Vendor on the way', assigned: 'Northside HVAC', sla: '2h left', updated: '8 min', category: 'HVAC', atRisk: true },
    { id: 2, title: 'Leak under kitchen sink', property: '214 Elm St · 2', priority: 'Urgent', status: 'Waiting on owner', assigned: 'Maintenance agent', sla: '1d 6h left', updated: '12 min', category: 'Plumbing', atRisk: true },
    { id: 3, title: 'Dishwasher not draining', property: '1120 Oak St · 2A', priority: 'Normal', status: 'Waiting on resident', assigned: 'Maintenance agent', sla: '8h left', updated: '1h', category: 'Appliances', atRisk: true },
    { id: 4, title: 'Window latch broken', property: '88 Pine Ave · 7A', priority: 'Normal', status: 'Entry notice pending', assigned: 'Maintenance agent', sla: '10h left', updated: '2h', category: 'Other', atRisk: true },
    { id: 5, title: 'Smoke detector chirping', property: 'Eastgate Lofts · 6D', priority: 'Normal', status: 'Scheduled Thu', assigned: 'Daniel Ortiz', sla: '3d left', updated: '3h', category: 'Electrical', atRisk: false },
    { id: 6, title: 'HVAC filters for 18 units', property: 'Eastgate Lofts', priority: 'Low', status: 'Waiting on you', assigned: 'Maintenance agent', sla: '6d left', updated: '6h', category: 'HVAC', atRisk: false },
    { id: 7, title: 'Balcony door handle loose', property: 'Willow Park · 12', priority: 'Low', status: 'Scheduled Fri', assigned: 'Daniel Ortiz', sla: '4d left', updated: '8h', category: 'Other', atRisk: false },
    { id: 8, title: 'Garbage disposal humming', property: 'Riverside Commons · 11', priority: 'Normal', status: 'Vendor on the way', assigned: 'Austin Plumbing Co', sla: '2d left', updated: '1d', category: 'Plumbing', atRisk: false }
  ],
  leads: [
    { id: 101, name: 'Maya Chen', property: 'Riverside Commons · 4B', stage: 'Inquiry', daysInStage: '1d', rent: '$2,150/mo', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80' },
    { id: 102, name: 'Liam Carter', property: 'Eastgate Lofts · 3A', stage: 'Inquiry', daysInStage: '2d', rent: '$1,950/mo', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80' },
    { id: 103, name: 'Priya Nair', property: 'Willow Park · 12B', stage: 'Inquiry', daysInStage: '3d', rent: '$2,400/mo', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&fit=crop&q=80' },
    { id: 104, name: 'Ava Thompson', property: 'Riverside Commons · 2C', stage: 'Tour booked', daysInStage: 'Today', rent: '$2,200/mo', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&fit=crop&q=80' },
    { id: 105, name: 'Sofia Ramirez', property: '214 Elm St · 1A', stage: 'Tour booked', daysInStage: '1d', rent: '$1,800/mo', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop&q=80' },
    { id: 106, name: 'Marcus Reed', property: 'Willow Park · 8F', stage: 'Tour booked', daysInStage: '2d', rent: '$2,350/mo', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80' },
    { id: 107, name: 'Noah Fischer', property: 'Eastgate Lofts · 5D', stage: 'Applied', daysInStage: '1d', rent: '$2,050/mo', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80' },
    { id: 108, name: 'Hannah Wells', property: 'Riverside Commons · 1A', stage: 'Applied', daysInStage: '2d', rent: '$2,100/mo', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop&q=80' },
    { id: 109, name: 'Isla Morgan', property: '1120 Oak St · 4', stage: 'Applied', daysInStage: '3d', rent: '$1,900/mo', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&fit=crop&q=80' },
    { id: 110, name: 'Amara Okafor', property: 'Eastgate Lofts · 2B', stage: 'Approved', daysInStage: 'Today', rent: '$2,150/mo', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80' },
    { id: 111, name: 'Ethan Brooks', property: 'Willow Park · 4A', stage: 'Approved', daysInStage: '1d', rent: '$2,500/mo', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&fit=crop&q=80' },
    { id: 112, name: 'Nadia Karimi', property: 'Riverside Commons · 3D', stage: 'Approved', daysInStage: '2d', rent: '$2,250/mo', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&fit=crop&q=80' },
    { id: 113, name: 'Walter Brooks', property: 'Willow Park · 1C', stage: 'Lease signed', daysInStage: 'Today', rent: '$2,400/mo', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80' },
    { id: 114, name: 'James Whitfield', property: 'Eastgate Lofts · 1E', stage: 'Lease signed', daysInStage: '1d', rent: '$1,980/mo', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80' },
    { id: 115, name: 'Chloe Park', property: 'Riverside Commons · 5A', stage: 'Lease signed', daysInStage: '2d', rent: '$2,300/mo', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop&q=80' }
  ],
  approvals: [
    {
      id: 1042,
      title: 'Dispatch plumber for a $640 repair',
      property: '214 Elm St · 2',
      category: 'Maintenance',
      tag: 'Over owner limit',
      time: '12 min ago',
      quote: '$640 ($500 owner limit)',
      vendor: 'Austin Plumbing Co',
      visitWindow: 'Today, 2:00 PM - 4:00 PM',
      residentName: 'Sarah Jenkins',
      residentAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop&q=80',
      residentMsg: 'The water under the sink is dripping quickly into a bucket. I placed towels but it needs fixing ASAP.',
      residentPhoto: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&fit=crop&q=80',
      agentWhy: [
        '2 vendor quotes compared ($640 vs $780)',
        'Vendor available today before weekend',
        'Water damage risk if delayed > 24 hours'
      ]
    },
    {
      id: 1043,
      title: "Reply to Maya and book Saturday's tour",
      property: 'Riverside Commons · 4B',
      category: 'Leasing',
      tag: 'Tour schedule',
      time: '24 min ago',
      quote: 'N/A',
      vendor: 'Self-guided smart lock',
      visitWindow: 'Sat, Nov 21 · 2:00 PM',
      residentName: 'Maya Chen',
      residentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80',
      residentMsg: 'Hi! I would love to see Unit 4B this Saturday afternoon around 2 PM if possible.',
      residentPhoto: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&fit=crop&q=80',
      agentWhy: [
        'Time slot is open on master calendar',
        'Lead identity verified via SMS',
        'Automated entry code queued'
      ]
    },
    {
      id: 1044,
      title: 'Send Robert Hale his September update',
      property: 'Riverside Commons',
      category: 'Owners',
      tag: 'Monthly report',
      time: '1h ago',
      quote: 'N/A',
      vendor: 'Veridian Owner Bot',
      visitWindow: 'Immediate email dispatch',
      residentName: 'Robert Hale (Owner)',
      residentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80',
      residentMsg: 'Monthly summary statement ready for approval before sending to owner inbox.',
      residentPhoto: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&fit=crop&q=80',
      agentWhy: [
        'All 120 rents reconciled for month',
        'No pending unapproved expenses',
        'Format matches owner preference'
      ]
    },
    {
      id: 1045,
      title: 'Offer renewal at current rent',
      property: 'Willow Park · 12B',
      category: 'Leasing',
      tag: 'Rent decision',
      time: '2h ago',
      quote: '$2,400/mo (0% increase)',
      vendor: 'Leasing Agent',
      visitWindow: 'Lease end: Dec 31',
      residentName: 'Priya Nair',
      residentAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&fit=crop&q=80',
      residentMsg: 'Tenant has 100% on-time payment record for 24 months. Market rate flat.',
      residentPhoto: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&fit=crop&q=80',
      agentWhy: [
        '24 month flawless payment history',
        'Turnover cost estimated at $1,800',
        'Owner policy permits 0% for 5-star tenants'
      ]
    },
    {
      id: 1046,
      title: 'Send 24 hour entry notice',
      property: 'Eastgate Lofts · 6D',
      category: 'Maintenance',
      tag: 'Legal notice',
      time: '3h ago',
      quote: 'N/A',
      vendor: 'Daniel Ortiz (Staff)',
      visitWindow: 'Tomorrow, 10:00 AM',
      residentName: 'David Kim',
      residentAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80',
      residentMsg: 'Chirping smoke detector maintenance notice dispatch required.',
      residentPhoto: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&fit=crop&q=80',
      agentWhy: [
        'Complies with Texas 24h entry laws',
        'Resident notified via App & SMS',
        'Staff technician scheduled'
      ]
    },
    {
      id: 1047,
      title: 'Release deposit hold for Unit 3B',
      property: 'Willow Park · 3B',
      category: 'Owners',
      tag: 'Financial release',
      time: '4h ago',
      quote: '$1,200 full refund',
      vendor: 'Finance Agent',
      visitWindow: 'Immediate ACH',
      residentName: 'Isla Morgan',
      residentAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&fit=crop&q=80',
      residentMsg: 'Move-out inspection verified 0 damage beyond normal wear.',
      residentPhoto: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&fit=crop&q=80',
      agentWhy: [
        'Inspection photo log cleared',
        'Zero outstanding utility balance',
        'Within 30-day legal window'
      ]
    }
  ],
  agents: [
    {
      id: 'orchestrator',
      name: 'Orchestrator',
      desc: 'Coordinates cross-agent tasks & escalation policies',
      running: true,
      metrics: ['100% Uptime', '0 Conflicts', '128 Delegations'],
      actsOwn: ['Routing emergency maintenance', 'Assigning incoming email leads'],
      alwaysAsks: ['Vendor quotes over owner limits', 'Legal notice dispatches'],
      updated: 'Synced 2 min ago'
    },
    {
      id: 'leasing',
      name: 'Leasing agent',
      desc: 'Answers inquiries, qualifies leads & books self-tours',
      running: true,
      metrics: ['4m 12s Response', '58 Tasks/wk', '96% Satisfied'],
      actsOwn: ['Instant lead inquiry responses', 'Self-tour smart lock scheduling'],
      alwaysAsks: ['Concession offers > $100', 'Non-standard lease terms'],
      updated: 'Synced 5 min ago'
    },
    {
      id: 'maintenance',
      name: 'Maintenance agent',
      desc: 'Triage requests, sends self-help, dispatches vendors',
      running: true,
      metrics: ['7 Self-helped', '38 Tasks/wk', '$1.2k Saved'],
      actsOwn: ['Self-help troubleshooting guides', 'Dispatching under $500 limit'],
      alwaysAsks: ['Repairs exceeding owner threshold', 'CapEx replacements'],
      updated: 'Synced 1 min ago'
    },
    {
      id: 'owner',
      name: 'Owner agent',
      desc: 'Prepares monthly reports & approval requests for owners',
      running: true,
      metrics: ['32 Reports/mo', '100% Reconciled', '7m Avg Approval'],
      actsOwn: ['Monthly financial statement drafts', 'Routine rent roll updates'],
      alwaysAsks: ['Distributing funds to bank accounts', 'Owner approval notifications'],
      updated: 'Synced 10 min ago'
    }
  ]
};
