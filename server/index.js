import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection with fallback to MongoDB Atlas or local
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://demo:demo@cluster0.mongodb.net/fiverr-clone?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).catch(err => {
  console.log('MongoDB connection failed, trying alternative connection...');
  // Fallback connection string
  mongoose.connect('mongodb://127.0.0.1:27017/fiverr-clone', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).catch(fallbackErr => {
    console.error('All MongoDB connections failed. Please ensure MongoDB is running or provide a valid MONGODB_URI in .env file');
    console.error('Original error:', err.message);
    console.error('Fallback error:', fallbackErr.message);
  });
});

// Seller Schema
const sellerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  languages: [String],
  skills: [String],
  rating: { type: Number, default: 5.0 },
  reviewsCount: { type: Number, default: 0 },
  level: { type: String, enum: ['New Seller', 'Level 1', 'Level 2', 'Top Rated'], default: 'New Seller' },
  responseTime: { type: String, default: '1 hour' },
  joinedDate: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// Category Schema
const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  icon: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Gig Schema
const gigSchema = new mongoose.Schema({
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller', required: true },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  images: [String],
  tags: [String],
  packages: {
    basic: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      deliveryTime: { type: String, required: true },
      revisions: { type: Number, required: true },
      features: [String]
    },
    standard: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      deliveryTime: { type: String, required: true },
      revisions: { type: Number, required: true },
      features: [String]
    },
    premium: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      deliveryTime: { type: String, required: true },
      revisions: { type: Number, required: true },
      features: [String]
    }
  },
  rating: { type: Number, default: 5.0 },
  reviewsCount: { type: Number, default: 0 },
  ordersInQueue: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Order Schema
const orderSchema = new mongoose.Schema({
  gigId: { type: mongoose.Schema.Types.ObjectId, ref: 'Gig', required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller', required: true },
  packageType: { type: String, enum: ['basic', 'standard', 'premium'], required: true },
  customerDetails: {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String, default: '' },
    requirements: { type: String, required: true }
  },
  price: { type: Number, required: true },
  deliveryTime: { type: String, required: true },
  status: { type: String, enum: ['pending', 'in_progress', 'delivered', 'completed', 'cancelled'], default: 'pending' },
  paymentMethod: { type: String, default: 'Cash on Delivery' },
  orderDate: { type: Date, default: Date.now },
  deliveryDate: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

// Review Schema
const reviewSchema = new mongoose.Schema({
  gigId: { type: mongoose.Schema.Types.ObjectId, ref: 'Gig', required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller', required: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  customerName: { type: String, required: true },
  customerAvatar: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Seller = mongoose.model('Seller', sellerSchema);
const Category = mongoose.model('Category', categorySchema);
const Gig = mongoose.model('Gig', gigSchema);
const Order = mongoose.model('Order', orderSchema);
const Review = mongoose.model('Review', reviewSchema);

// Seed data
async function seedData() {
  try {
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      // Create categories
      const categories = [
        {
          name: "Graphics & Design",
          slug: "graphics-design",
          icon: "Palette",
          description: "Logo design, web design, print design, and more"
        },
        {
          name: "Digital Marketing",
          slug: "digital-marketing",
          icon: "TrendingUp",
          description: "Social media, SEO, content marketing, and advertising"
        },
        {
          name: "Writing & Translation",
          slug: "writing-translation",
          icon: "PenTool",
          description: "Content writing, copywriting, translation services"
        },
        {
          name: "Video & Animation",
          slug: "video-animation",
          icon: "Video",
          description: "Video editing, animation, motion graphics"
        },
        {
          name: "Music & Audio",
          slug: "music-audio",
          icon: "Music",
          description: "Voice over, music production, audio editing"
        },
        {
          name: "Programming & Tech",
          slug: "programming-tech",
          icon: "Code",
          description: "Web development, mobile apps, software development"
        }
      ];

      const createdCategories = await Category.insertMany(categories);

      // Create sellers
      const sellers = [
        {
          name: "Sarah Johnson",
          username: "sarah_designs",
          email: "sarah@example.com",
          avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          title: "Professional Logo & Brand Designer",
          description: "I'm a creative designer with 5+ years of experience in branding and logo design. I help businesses create memorable visual identities.",
          location: "New York, USA",
          languages: ["English", "Spanish"],
          skills: ["Logo Design", "Branding", "Illustrator", "Photoshop"],
          rating: 4.9,
          reviewsCount: 127,
          level: "Top Rated",
          responseTime: "1 hour"
        },
        {
          name: "Alex Chen",
          username: "alex_dev",
          email: "alex@example.com",
          avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          title: "Full Stack Web Developer",
          description: "Experienced developer specializing in React, Node.js, and modern web technologies. I build scalable web applications.",
          location: "San Francisco, USA",
          languages: ["English", "Mandarin"],
          skills: ["React", "Node.js", "JavaScript", "MongoDB"],
          rating: 4.8,
          reviewsCount: 89,
          level: "Level 2",
          responseTime: "2 hours"
        },
        {
          name: "Maria Rodriguez",
          username: "maria_writer",
          email: "maria@example.com",
          avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          title: "Content Writer & SEO Specialist",
          description: "Professional content writer with expertise in SEO optimization. I create engaging content that ranks well on search engines.",
          location: "Barcelona, Spain",
          languages: ["English", "Spanish", "French"],
          skills: ["Content Writing", "SEO", "Copywriting", "Research"],
          rating: 4.7,
          reviewsCount: 156,
          level: "Level 2",
          responseTime: "3 hours"
        },
        {
          name: "David Kim",
          username: "david_video",
          email: "david@example.com",
          avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          title: "Video Editor & Motion Graphics Artist",
          description: "Creative video editor with 4+ years of experience in post-production and motion graphics. I bring your vision to life.",
          location: "Los Angeles, USA",
          languages: ["English", "Korean"],
          skills: ["Video Editing", "After Effects", "Premiere Pro", "Motion Graphics"],
          rating: 4.9,
          reviewsCount: 73,
          level: "Level 1",
          responseTime: "4 hours"
        }
      ];

      const createdSellers = await Seller.insertMany(sellers);

      // Create gigs
      const gigs = [
        {
          sellerId: createdSellers[0]._id,
          categoryId: createdCategories[0]._id,
          title: "I will design a professional logo for your business",
          description: "Get a stunning, professional logo that represents your brand perfectly. I'll work with you to create a unique design that stands out from the competition. Includes multiple concepts, unlimited revisions, and all file formats.",
          images: [
            "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1",
            "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
          ],
          tags: ["logo", "branding", "design", "business"],
          packages: {
            basic: {
              title: "Basic Logo",
              description: "1 logo concept, 2 revisions, PNG/JPG files",
              price: 25,
              deliveryTime: "2 days",
              revisions: 2,
              features: ["1 Logo Concept", "2 Revisions", "PNG & JPG Files", "24h Delivery"]
            },
            standard: {
              title: "Standard Package",
              description: "3 logo concepts, 5 revisions, all file formats",
              price: 50,
              deliveryTime: "3 days",
              revisions: 5,
              features: ["3 Logo Concepts", "5 Revisions", "All File Formats", "Vector Files", "Brand Guidelines"]
            },
            premium: {
              title: "Premium Branding",
              description: "5 concepts, unlimited revisions, complete brand package",
              price: 100,
              deliveryTime: "5 days",
              revisions: -1,
              features: ["5 Logo Concepts", "Unlimited Revisions", "Complete Brand Package", "Business Card Design", "Letterhead Design", "Brand Guidelines"]
            }
          },
          rating: 4.9,
          reviewsCount: 45,
          featured: true
        },
        {
          sellerId: createdSellers[1]._id,
          categoryId: createdCategories[5]._id,
          title: "I will develop a modern responsive website using React",
          description: "Get a professional, modern website built with the latest technologies. I specialize in React development and create fast, responsive websites that look great on all devices. Perfect for businesses, portfolios, and e-commerce.",
          images: [
            "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1",
            "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
          ],
          tags: ["react", "website", "development", "responsive"],
          packages: {
            basic: {
              title: "Landing Page",
              description: "Single page responsive website",
              price: 150,
              deliveryTime: "5 days",
              revisions: 3,
              features: ["Responsive Design", "3 Revisions", "Basic SEO", "Contact Form"]
            },
            standard: {
              title: "Multi-Page Website",
              description: "Up to 5 pages with advanced features",
              price: 300,
              deliveryTime: "7 days",
              revisions: 5,
              features: ["Up to 5 Pages", "Advanced Features", "CMS Integration", "SEO Optimization", "Mobile Responsive"]
            },
            premium: {
              title: "Full Web Application",
              description: "Complete web app with backend integration",
              price: 600,
              deliveryTime: "14 days",
              revisions: 7,
              features: ["Full Web Application", "Backend Integration", "Database Setup", "User Authentication", "Admin Panel", "Deployment"]
            }
          },
          rating: 4.8,
          reviewsCount: 32,
          featured: true
        },
        {
          sellerId: createdSellers[2]._id,
          categoryId: createdCategories[2]._id,
          title: "I will write SEO optimized content for your website",
          description: "Boost your website's search rankings with professionally written, SEO-optimized content. I research keywords, create engaging copy, and ensure your content ranks well on Google while providing value to your readers.",
          images: [
            "https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1",
            "https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
          ],
          tags: ["content", "seo", "writing", "copywriting"],
          packages: {
            basic: {
              title: "Blog Post",
              description: "1 SEO optimized blog post (500 words)",
              price: 20,
              deliveryTime: "2 days",
              revisions: 2,
              features: ["500 Words", "SEO Optimized", "Keyword Research", "2 Revisions"]
            },
            standard: {
              title: "Website Content",
              description: "Up to 5 pages of website content",
              price: 75,
              deliveryTime: "5 days",
              revisions: 3,
              features: ["Up to 5 Pages", "SEO Optimization", "Meta Descriptions", "Keyword Integration", "Competitor Analysis"]
            },
            premium: {
              title: "Content Strategy",
              description: "Complete content strategy with 10 articles",
              price: 200,
              deliveryTime: "10 days",
              revisions: 5,
              features: ["10 Articles", "Content Strategy", "Editorial Calendar", "Social Media Posts", "Email Templates", "Performance Tracking"]
            }
          },
          rating: 4.7,
          reviewsCount: 67
        },
        {
          sellerId: createdSellers[3]._id,
          categoryId: createdCategories[3]._id,
          title: "I will edit your video with professional quality",
          description: "Transform your raw footage into a polished, professional video. I provide high-quality video editing services including color correction, audio enhancement, transitions, and motion graphics to make your content stand out.",
          images: [
            "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1",
            "https://images.pexels.com/photos/3585089/pexels-photo-3585089.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
          ],
          tags: ["video", "editing", "motion graphics", "post-production"],
          packages: {
            basic: {
              title: "Basic Edit",
              description: "Simple video editing up to 5 minutes",
              price: 40,
              deliveryTime: "3 days",
              revisions: 2,
              features: ["Up to 5 Minutes", "Basic Cuts", "Color Correction", "Audio Enhancement"]
            },
            standard: {
              title: "Professional Edit",
              description: "Advanced editing up to 15 minutes",
              price: 100,
              deliveryTime: "5 days",
              revisions: 3,
              features: ["Up to 15 Minutes", "Advanced Transitions", "Motion Graphics", "Sound Design", "Title Cards"]
            },
            premium: {
              title: "Cinematic Production",
              description: "Full cinematic treatment up to 30 minutes",
              price: 250,
              deliveryTime: "7 days",
              revisions: 5,
              features: ["Up to 30 Minutes", "Cinematic Color Grading", "Custom Motion Graphics", "Professional Sound Mix", "Multiple Formats", "Thumbnail Design"]
            }
          },
          rating: 4.9,
          reviewsCount: 28,
          featured: true
        }
      ];

      await Gig.insertMany(gigs);

      // Create sample reviews
      const reviews = [
        {
          gigId: (await Gig.findOne({ title: { $regex: /logo/ } }))._id,
          sellerId: createdSellers[0]._id,
          orderId: new mongoose.Types.ObjectId(),
          customerName: "John Smith",
          customerAvatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          comment: "Absolutely amazing work! Sarah delivered exactly what I was looking for. The logo is perfect for my business and the communication was excellent throughout the process."
        },
        {
          gigId: (await Gig.findOne({ title: { $regex: /website/ } }))._id,
          sellerId: createdSellers[1]._id,
          orderId: new mongoose.Types.ObjectId(),
          customerName: "Emily Davis",
          customerAvatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          comment: "Alex is a fantastic developer! The website looks modern and works perfectly on all devices. Highly recommend for any web development needs."
        }
      ];

      await Review.insertMany(reviews);
      console.log('Sample data created successfully!');
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

// API Routes

// Categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gigs
app.get('/api/gigs', async (req, res) => {
  try {
    const { category, search, featured } = req.query;
    let query = { active: true };
    
    if (category) {
      const categoryDoc = await Category.findOne({ slug: category });
      if (categoryDoc) {
        query.categoryId = categoryDoc._id;
      }
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    if (featured === 'true') {
      query.featured = true;
    }
    
    const gigs = await Gig.find(query)
      .populate('sellerId')
      .populate('categoryId')
      .sort({ featured: -1, createdAt: -1 });
    
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/gigs/:id', async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id)
      .populate('sellerId')
      .populate('categoryId');
    
    if (!gig) {
      return res.status(404).json({ error: 'Gig not found' });
    }
    
    res.json(gig);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sellers
app.get('/api/sellers/:id', async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id);
    if (!seller) {
      return res.status(404).json({ error: 'Seller not found' });
    }
    res.json(seller);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sellers/:id/gigs', async (req, res) => {
  try {
    const gigs = await Gig.find({ sellerId: req.params.id, active: true })
      .populate('categoryId');
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reviews
app.get('/api/gigs/:id/reviews', async (req, res) => {
  try {
    const reviews = await Review.find({ gigId: req.params.id })
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Orders
app.post('/api/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('gigId')
      .populate('sellerId')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Initialize database and start server
mongoose.connection.once('open', async () => {
  console.log('Connected to MongoDB');
  await seedData();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
  console.log('Please ensure MongoDB is running locally or provide a valid MONGODB_URI in your .env file');
  console.log('You can also use MongoDB Atlas by setting MONGODB_URI in your .env file');
});