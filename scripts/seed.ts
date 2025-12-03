import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User';
import Service from '../models/Service';
import CustomerProfile from '../models/CustomerProfile';
import TaskerProfile from '../models/TaskerProfile';
import { UserRole, ServiceCategory, VerificationStatus } from '../types';

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gharsewa';

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Drop collections to remove old indexes
    const db = mongoose.connection.db;
    if (db) {
      await db.collection('users').drop().catch(() => {});
      await db.collection('services').drop().catch(() => {});
      await db.collection('customerprofiles').drop().catch(() => {});
      await db.collection('taskerprofiles').drop().catch(() => {});
      console.log('🗑️  Dropped existing collections and indexes');
    }

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      phone: '9801111111',
      password: 'password123',
      role: UserRole.ADMIN,
      isActive: true,
      emailVerified: true,
      phoneVerified: true,
    });
    console.log('✅ Created admin user');

    // Create Customer Users
    const customer1 = await User.create({
      name: 'Rajesh Sharma',
      email: 'customer@test.com',
      phone: '9802222222',
      password: 'password123',
      role: UserRole.CUSTOMER,
      isActive: true,
    });

    await CustomerProfile.create({
      userId: customer1._id,
      addresses: [
        {
          label: 'Home',
          street: 'Thamel Road',
          area: 'Thamel',
          city: 'Kathmandu',
          landmark: 'Near Garden of Dreams',
          isDefault: true,
        },
      ],
    });

    const customer2 = await User.create({
      name: 'Sita Rai',
      email: 'sita@example.com',
      phone: '9803333333',
      password: 'password123',
      role: UserRole.CUSTOMER,
      isActive: true,
    });

    await CustomerProfile.create({
      userId: customer2._id,
      addresses: [],
    });

    console.log('✅ Created customer users');

    // Create Tasker Users
    const tasker1 = await User.create({
      name: 'Ram Bahadur',
      email: 'tasker@test.com',
      phone: '9804444444',
      password: 'password123',
      role: UserRole.TASKER,
      isActive: true,
    });

    await TaskerProfile.create({
      userId: tasker1._id,
      verificationStatus: VerificationStatus.APPROVED,
      skills: [ServiceCategory.PLUMBING, ServiceCategory.ELECTRICAL],
      serviceAreas: ['Kathmandu', 'Lalitpur'],
      hourlyRate: 500,
      bio: 'Experienced plumber and electrician with 10+ years of experience',
      trainingCompleted: true,
      certificationNumber: 'GS-2024-001234',
      isAvailable: true,
      rating: 4.8,
      totalJobs: 45,
      totalEarnings: 125000,
    });

    const tasker2 = await User.create({
      name: 'Krishna Thapa',
      email: 'krishna@example.com',
      phone: '9805555555',
      password: 'password123',
      role: UserRole.TASKER,
      isActive: true,
    });

    await TaskerProfile.create({
      userId: tasker2._id,
      verificationStatus: VerificationStatus.APPROVED,
      skills: [ServiceCategory.CLEANING, ServiceCategory.FURNITURE_ASSEMBLY],
      serviceAreas: ['Kathmandu'],
      hourlyRate: 400,
      bio: 'Professional cleaner and furniture assembler',
      trainingCompleted: true,
      certificationNumber: 'GS-2024-001235',
      isAvailable: true,
      rating: 4.9,
      totalJobs: 67,
      totalEarnings: 98000,
    });

    console.log('✅ Created tasker users');

    // Create Services
    const services = [
      // Plumbing Services
      {
        name: 'Tap Washer Replacement',
        nameNepali: 'ट्याप वासर रिप्लेसमेन्ट',
        description: 'Fix leaking taps by replacing worn-out washers',
        descriptionNepali: 'पुराना वासर बदलेर चुहावट ठीक गर्नुहोस्',
        category: ServiceCategory.PLUMBING,
        basePrice: 300,
        priceUnit: 'per tap',
        duration: 30,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Inspection', 'Washer replacement', 'Testing'],
        additionalCharges: [
          { name: 'Premium washer', amount: 100, description: 'High-quality washer' },
        ],
      },
      {
        name: 'Toilet Flush Repair',
        nameNepali: 'शौचालय फ्लश मर्मत',
        description: 'Complete toilet flush mechanism repair and adjustment',
        category: ServiceCategory.PLUMBING,
        basePrice: 500,
        priceUnit: 'per toilet',
        duration: 45,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Flush inspection', 'Mechanism repair', 'Water level adjustment', 'Testing'],
      },
      {
        name: 'Pipe Leak Repair',
        nameNepali: 'पाइप चुहावट मर्मत',
        description: 'Fix leaking pipes with professional sealing',
        category: ServiceCategory.PLUMBING,
        basePrice: 800,
        priceUnit: 'per leak point',
        duration: 60,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Leak detection', 'Pipe sealing', 'Pressure testing'],
      },

      // Electrical Services
      {
        name: 'Fan Installation',
        nameNepali: 'पंखा जडान',
        description: 'Professional ceiling fan installation with wiring',
        category: ServiceCategory.ELECTRICAL,
        basePrice: 600,
        priceUnit: 'per fan',
        duration: 60,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Fan mounting', 'Wiring', 'Testing', 'Safety check'],
        additionalCharges: [
          { name: 'Regulator installation', amount: 200, description: 'Fan speed regulator' },
        ],
      },
      {
        name: 'Light Fixture Installation',
        nameNepali: 'बत्ति जडान',
        description: 'Install new light fixtures and switches',
        category: ServiceCategory.ELECTRICAL,
        basePrice: 400,
        priceUnit: 'per fixture',
        duration: 30,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Fixture mounting', 'Wiring connection', 'Testing'],
      },
      {
        name: 'MCB/Fuse Box Repair',
        nameNepali: 'MCB/फ्यूज बक्स मर्मत',
        description: 'Electrical panel inspection and repair',
        category: ServiceCategory.ELECTRICAL,
        basePrice: 1000,
        priceUnit: 'per service',
        duration: 90,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Panel inspection', 'MCB replacement', 'Wiring check', 'Safety testing'],
      },

      // Cleaning Services
      {
        name: 'Deep Home Cleaning',
        nameNepali: 'गहिरो घर सफाई',
        description: 'Complete home deep cleaning service',
        category: ServiceCategory.CLEANING,
        basePrice: 2500,
        priceUnit: 'per 1000 sq ft',
        duration: 180,
        isActive: true,
        warranty: false,
        warrantyDays: 0,
        whatsIncluded: ['Floor cleaning', 'Kitchen cleaning', 'Bathroom cleaning', 'Dusting', 'Mopping'],
      },
      {
        name: 'Bathroom Deep Cleaning',
        nameNepali: 'बाथरूम गहिरो सफाई',
        description: 'Professional bathroom sanitization',
        category: ServiceCategory.CLEANING,
        basePrice: 800,
        priceUnit: 'per bathroom',
        duration: 60,
        isActive: true,
        warranty: false,
        warrantyDays: 0,
        whatsIncluded: ['Tile scrubbing', 'Toilet cleaning', 'Sink cleaning', 'Mirror cleaning'],
      },

      // Furniture Assembly
      {
        name: 'Bed Assembly',
        nameNepali: 'खाट जोड्ने',
        description: 'Professional bed frame assembly and installation',
        category: ServiceCategory.FURNITURE_ASSEMBLY,
        basePrice: 1000,
        priceUnit: 'per bed',
        duration: 90,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Frame assembly', 'Hardware installation', 'Leveling', 'Testing'],
      },
      {
        name: 'Wardrobe Assembly',
        nameNepali: 'वार्डरोब जोड्ने',
        description: 'Complete wardrobe assembly service',
        category: ServiceCategory.FURNITURE_ASSEMBLY,
        basePrice: 1500,
        priceUnit: 'per wardrobe',
        duration: 120,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Panel assembly', 'Door installation', 'Shelving setup', 'Hardware fitting'],
      },

      // Painting
      {
        name: 'Room Painting',
        nameNepali: 'कोठा रंगाई',
        description: 'Professional room painting service',
        category: ServiceCategory.PAINTING,
        basePrice: 5000,
        priceUnit: 'per room',
        duration: 480,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Surface preparation', 'Primer coat', '2 finish coats', 'Clean up'],
        additionalCharges: [
          { name: 'Premium paint', amount: 1000, description: 'High-quality paint upgrade' },
        ],
      },

      // AC Repair
      {
        name: 'AC Service & Cleaning',
        nameNepali: 'AC सर्भिस र सफाई',
        description: 'Complete AC servicing and deep cleaning',
        category: ServiceCategory.AC_REPAIR,
        basePrice: 1200,
        priceUnit: 'per AC',
        duration: 90,
        isActive: true,
        warranty: true,
        warrantyDays: 7,
        whatsIncluded: ['Filter cleaning', 'Coil cleaning', 'Gas pressure check', 'Performance testing'],
        additionalCharges: [
          { name: 'Gas refill', amount: 2500, description: 'AC gas top-up if needed' },
        ],
      },
    ];

    await Service.insertMany(services);
    console.log('✅ Created services');

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('📝 Test Credentials:');
    console.log('   Admin: admin@test.com / password123');
    console.log('   Customer: customer@test.com / password123');
    console.log('   Tasker: tasker@test.com / password123\n');

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();

