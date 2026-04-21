import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding initial data...')

  // Create Users
  const student = await prisma.user.upsert({
    where: { email: 'student@doctopia.in' },
    update: {},
    create: {
      email: 'student@doctopia.in',
      name: 'Dr. Student',
      role: 'STUDENT',
    },
  })

  const admin = await prisma.user.upsert({
    where: { email: 'admin@doctopia.in' },
    update: {},
    create: {
      email: 'admin@doctopia.in',
      name: 'System Admin',
      role: 'ADMIN',
    },
  })

  // Create Curriculum Hierarchy
  const genMed = await prisma.subject.create({
    data: {
      name: 'General Medicine',
      order: 1,
      systems: {
        create: [
          {
            name: 'Cardiovascular System',
            order: 1,
            topics: {
              create: [
                {
                  name: 'Heart Anatomy',
                  order: 1,
                  noteContent: `
<h2>Anatomy Review</h2>
<p className="mb-4">The cardiovascular system consists of the heart, blood vessels, and blood. The heart is a muscular organ situated in the middle mediastinum. It is enclosed in a fibroserous sac called the <strong>pericardium</strong>. The heart wall has three layers: <strong>epicardium, myocardium, and endocardium</strong>.</p>
<p className="mb-6">Blood supply to the heart is primarily via the <strong>right and left coronary arteries</strong>, which arise from the ascending aorta. Venous drainage is mainly into the coronary sinus, which empties into the right atrium.</p>

<div className="bg-[#fff9e6] rounded-xl p-6 border border-[#ffe599]">
  <h3 className="flex items-center text-lg font-bold text-yellow-800 mb-4">
    <span className="mr-2 text-xl">⚡</span> High-Yield Points
  </h3>
  <ul className="list-disc pl-5 space-y-2 text-yellow-900">
    <li><strong>LAD (Left Anterior Descending)</strong> artery is the most commonly occluded coronary artery (widow maker).</li>
    <li><strong>S3 heart sound</strong> is associated with heart failure and volume overload.</li>
  </ul>
</div>
                  `
                },
                { name: 'Cardiac Cycle', order: 2, noteContent: '<p>Content for Cardiac Cycle coming soon.</p>' },
                { name: 'ECG Basics', order: 3, noteContent: '<p>Content for ECG Basics coming soon.</p>' },
              ]
            }
          },
          { name: 'Respiratory System', order: 2 },
          { name: 'Gastroenterology', order: 3 },
        ]
      }
    }
  })

  await prisma.subject.create({
    data: { name: 'Pharmacology', order: 2 }
  })
  
  await prisma.subject.create({
    data: { name: 'General Surgery', order: 3 }
  })

  await prisma.subject.create({
    data: { name: 'Obstetrics & Gynecology', order: 4 }
  })

  // Set initial progress for the student
  const heartAnatomyTopic = await prisma.topic.findFirst({
    where: { name: 'Heart Anatomy' }
  })

  if (heartAnatomyTopic) {
    await prisma.topicProgress.create({
      data: {
        userId: student.id,
        topicId: heartAnatomyTopic.id,
        status: 'REVIEWED',
        confidence: 85
      }
    })
  }
  
  const cardiacCycleTopic = await prisma.topic.findFirst({
    where: { name: 'Cardiac Cycle' }
  })

  if (cardiacCycleTopic) {
    await prisma.topicProgress.create({
      data: {
        userId: student.id,
        topicId: cardiacCycleTopic.id,
        status: 'IN_PROGRESS',
        confidence: 40
      }
    })
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
