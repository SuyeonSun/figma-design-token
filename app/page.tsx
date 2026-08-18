'use client';

import { Avatar, Box, Button, Card, CardContent, Chip, Divider, LinearProgress, List, ListItem, ListItemAvatar, ListItemText, Stack, Typography } from '@mui/material';

const metrics = [
  { label: 'Total revenue', value: '$24.8M', change: '+12.5%', marker: '+', accent: 'var(--colors-blue-600)', soft: 'var(--colors-blue-100)' },
  { label: 'Active users', value: '8,429', change: '+8.2%', marker: '@', accent: 'var(--colors-green-600)', soft: 'var(--colors-green-100)' },
  { label: 'Tasks completed', value: '1,284', change: '+4.6%', marker: 'OK', accent: 'var(--colors-blue-600)', soft: 'var(--colors-blue-100)' },
];

const activities = [
  ['Kim Suyeon', 'Completed the Onboarding project.', 'KS'],
  ['Lee Minjun', 'Shared a new report.', 'LM'],
  ['Park Jiwoo', 'Requested a design review.', 'PJ'],
];

export default function DashboardPage() {
  return (
    <Box sx={{ minHeight: '100vh', p: { xs: 'var(--spacing-md)', md: 'var(--spacing-lg)' }, bgcolor: 'var(--colors-gray-100)', color: 'var(--colors-gray-900)', fontFamily: 'var(--font-families-body)' }}>
      <Box sx={{ maxWidth: 1180, mx: 'auto' }}>
        <Stack direction="row" sx={{ mb: 'var(--spacing-xl)', alignItems: 'center', justifyContent: 'space-between' }}>
          <Stack direction="row" sx={{ gap: 'var(--spacing-sm)', alignItems: 'center' }}>
            <Box sx={{ display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: 'var(--border-radius-lg)', bgcolor: 'var(--colors-blue-600)', color: 'var(--colors-white)', fontWeight: 700 }}>D</Box>
            <Typography variant="h5">Overview</Typography>
          </Stack>
          <Button variant="contained" sx={{ bgcolor: 'var(--colors-blue-600)', borderRadius: 'var(--border-radius-lg)', '&:hover': { bgcolor: 'var(--colors-blue-700)' } }}>Create report</Button>
        </Stack>

        <Box sx={{ mb: 'var(--spacing-lg)' }}>
          <Typography variant="h3">Good morning, Suyeon</Typography>
          <Typography sx={{ mt: 'var(--spacing-sm)', color: 'var(--colors-gray-600)' }}>Here is your team&apos;s progress at a glance.</Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 'var(--spacing-md)', mb: 'var(--spacing-md)' }}>
          {metrics.map((metric) => (
            <Card key={metric.label} sx={{ bgcolor: 'var(--colors-white)', borderRadius: 'var(--border-radius-xl)' }}>
              <CardContent sx={{ p: 'var(--spacing-md) !important' }}><Stack direction="row" sx={{ justifyContent: 'space-between' }}><Box><Typography variant="body2" sx={{ color: 'var(--colors-gray-600)' }}>{metric.label}</Typography><Typography variant="h4" sx={{ mt: 'var(--spacing-sm)' }}>{metric.value}</Typography><Chip label={metric.change} size="small" sx={{ mt: 'var(--spacing-sm)', bgcolor: metric.soft, color: metric.accent, fontWeight: 700 }} /></Box><Avatar sx={{ bgcolor: metric.soft, color: metric.accent, fontWeight: 700 }}>{metric.marker}</Avatar></Stack></CardContent>
            </Card>
          ))}
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.55fr 1fr' }, gap: 'var(--spacing-md)' }}>
          <Card sx={{ bgcolor: 'var(--colors-white)', borderRadius: 'var(--border-radius-xl)' }}><CardContent sx={{ p: 'var(--spacing-md) !important' }}><Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}><Box><Typography variant="h6">Monthly target</Typography><Typography variant="body2" sx={{ mt: 'var(--spacing-xs)', color: 'var(--colors-gray-600)' }}>August progress</Typography></Box><Typography sx={{ color: 'var(--colors-gray-600)' }}>...</Typography></Stack><Box sx={{ mt: 'var(--spacing-xl)', mb: 'var(--spacing-md)' }}><Stack direction="row" sx={{ mb: 'var(--spacing-xs)', justifyContent: 'space-between' }}><Typography variant="body2">$18.6M / $25M</Typography><Typography variant="body2" sx={{ color: 'var(--colors-blue-600)', fontWeight: 700 }}>74%</Typography></Stack><LinearProgress variant="determinate" value={74} sx={{ height: 10, borderRadius: 'var(--border-radius-lg)', bgcolor: 'var(--colors-blue-100)', '& .MuiLinearProgress-bar': { bgcolor: 'var(--colors-blue-600)' } }} /></Box><Stack direction="row" sx={{ mt: 'var(--spacing-lg)', gap: 'var(--spacing-md)' }}><Box><Typography variant="h6">$6.2M</Typography><Typography variant="body2" sx={{ color: 'var(--colors-gray-600)' }}>This week</Typography></Box><Divider orientation="vertical" flexItem sx={{ borderColor: 'var(--colors-gray-200)' }} /><Box><Typography variant="h6">17 days</Typography><Typography variant="body2" sx={{ color: 'var(--colors-gray-600)' }}>Remaining</Typography></Box></Stack></CardContent></Card>
          <Card sx={{ bgcolor: 'var(--colors-white)', borderRadius: 'var(--border-radius-xl)' }}><CardContent sx={{ p: 'var(--spacing-md) !important' }}><Typography variant="h6">Recent activity</Typography><List disablePadding sx={{ mt: 'var(--spacing-sm)' }}>{activities.map(([name, detail, initials]) => <ListItem key={name} disableGutters><ListItemAvatar><Avatar sx={{ bgcolor: 'var(--colors-blue-100)', color: 'var(--colors-blue-700)', fontSize: 12 }}>{initials}</Avatar></ListItemAvatar><ListItemText primary={<Typography variant="body2" sx={{ fontWeight: 700 }}>{name}</Typography>} secondary={<Typography variant="caption" sx={{ color: 'var(--colors-gray-600)' }}>{detail}</Typography>} /></ListItem>)}</List></CardContent></Card>
        </Box>
      </Box>
    </Box>
  );
}
