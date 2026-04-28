import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean up existing data
  await prisma.impactLog.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.cascade.deleteMany();
  await prisma.need.deleteMany();
  await prisma.zone.deleteMany();
  await prisma.volunteer.deleteMany();
  await prisma.nGO.deleteMany();

  // Create Zones (Varanpur dummy data)
  const zones = [
    { name: 'River Basin Area', lat: 25.3176, lng: 82.9739 },
    { name: 'Old Market District', lat: 25.3250, lng: 82.9800 },
    { name: 'Industrial Colony', lat: 25.3100, lng: 82.9650 },
    { name: 'University Quarter', lat: 25.3300, lng: 82.9900 },
    { name: 'Temple Road Corridor', lat: 25.3180, lng: 82.9850 },
    { name: 'Slum Rehabilitation Zone', lat: 25.3050, lng: 82.9700 },
    { name: 'North Varanpur', lat: 25.3350, lng: 82.9750, deadZone: true },
  ];

  const createdZones = [];
  for (const zone of zones) {
    const created = await prisma.zone.create({ data: zone });
    createdZones.push(created);
  }
  console.log(`Created ${createdZones.length} zones.`);

  // Create Volunteers
  const volunteers = [
    { name: 'Aarav Patel', phone: '9876543210', skills: 'Medical,First Aid', neighborhood: 'Old Market District', capacity: 5 },
    { name: 'Priya Sharma', phone: '9876543211', skills: 'Education,Teaching', neighborhood: 'University Quarter', capacity: 3 },
    { name: 'Rahul Singh', phone: '9876543212', skills: 'Logistics,Driving', neighborhood: 'Industrial Colony', capacity: 8 },
    { name: 'Ananya Gupta', phone: '9876543213', skills: 'Food Distribution', neighborhood: 'River Basin Area', capacity: 10 },
    { name: 'Vikram Joshi', phone: '9876543214', skills: 'Mental Health,Counseling', neighborhood: 'Temple Road Corridor', capacity: 4 },
  ];

  for (let i = 0; i < 15; i++) {
     volunteers.push({
         name: `Volunteer ${i+6}`,
         phone: `98765432${15+i}`,
         skills: ['Food Distribution', 'Medical', 'Shelter', 'Education', 'Water'][Math.floor(Math.random() * 5)],
         neighborhood: zones[Math.floor(Math.random() * zones.length)].name,
         capacity: Math.floor(Math.random() * 8) + 2
     });
  }

  const createdVolunteers = [];
  for (const v of volunteers) {
    const created = await prisma.volunteer.create({ data: v });
    createdVolunteers.push(created);
  }
  console.log(`Created ${createdVolunteers.length} volunteers.`);

  // Create Needs
  const needTypes = ['Food', 'Water', 'Medical', 'Education', 'Shelter', 'Safety', 'Mental Health', 'Other'];
  const urgencies = ['Needed Today', 'This Week', 'Ongoing Issue'];
  
  const needsToCreate = [];
  
  // Specific needs for cascades
  needsToCreate.push({
    type: 'Food',
    zoneId: createdZones.find(z => z.name === 'River Basin Area')!.id,
    urgency: 'Needed Today',
    severityScore: 85,
    daysUnresolved: 15,
    description: 'Critical food shortage for 50 families due to supply chain disruption.',
    status: 'active',
    lat: 25.3170,
    lng: 82.9730,
  });

  needsToCreate.push({
    type: 'Education',
    zoneId: createdZones.find(z => z.name === 'Industrial Colony')!.id,
    urgency: 'Ongoing Issue',
    severityScore: 75,
    daysUnresolved: 35,
    description: 'High rate of school dropouts observed in the last month.',
    status: 'active',
    lat: 25.3110,
    lng: 82.9660,
  });
  
  needsToCreate.push({
    type: 'Shelter',
    zoneId: createdZones.find(z => z.name === 'North Varanpur')!.id,
    urgency: 'This Week',
    severityScore: 92,
    daysUnresolved: 10,
    description: 'Families displaced by localized flooding need temporary shelter.',
    status: 'active',
    lat: 25.3340,
    lng: 82.9740,
  });

  // Random needs
  for (let i = 0; i < 47; i++) {
    const zone = createdZones[Math.floor(Math.random() * createdZones.length)];
    // Don't put too many needs in the dead zone
    if (zone.deadZone && Math.random() > 0.1) continue; 

    needsToCreate.push({
      type: needTypes[Math.floor(Math.random() * needTypes.length)],
      zoneId: zone.id,
      urgency: urgencies[Math.floor(Math.random() * urgencies.length)],
      severityScore: Math.floor(Math.random() * 60) + 10,
      daysUnresolved: Math.floor(Math.random() * 20),
      description: `Need assistance with ${needTypes[Math.floor(Math.random() * needTypes.length)].toLowerCase()} in ${zone.name}.`,
      status: Math.random() > 0.8 ? 'resolved' : 'active',
      lat: zone.lat + (Math.random() - 0.5) * 0.01,
      lng: zone.lng + (Math.random() - 0.5) * 0.01,
      resolvedById: Math.random() > 0.8 ? createdVolunteers[Math.floor(Math.random() * createdVolunteers.length)].id : null
    });
  }

  for (const n of needsToCreate) {
    await prisma.need.create({ data: n });
  }
  console.log(`Created ${needsToCreate.length} needs.`);

  // Create Cascades
  const cascades = [
    {
      title: 'Food shortage -> Medical surge',
      triggerType: 'Food',
      outcomeType: 'Medical',
      zoneId: createdZones.find(z => z.name === 'River Basin Area')!.id,
      confidenceScore: 84,
      daysToImpact: 18,
      status: 'active',
    },
    {
      title: 'School dropout -> Child labor risk',
      triggerType: 'Education',
      outcomeType: 'Safety', // Child labor maps to safety
      zoneId: createdZones.find(z => z.name === 'Industrial Colony')!.id,
      confidenceScore: 71,
      daysToImpact: 30,
      status: 'active',
    },
    {
      title: 'Flood displacement -> Mental health cascade',
      triggerType: 'Shelter',
      outcomeType: 'Mental Health',
      zoneId: createdZones.find(z => z.name === 'North Varanpur')!.id,
      confidenceScore: 91,
      daysToImpact: 12,
      status: 'active',
    }
  ];

  for (const c of cascades) {
    await prisma.cascade.create({ data: c });
  }
  console.log(`Created ${cascades.length} cascades.`);

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
