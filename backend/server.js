const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/services_db')
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.error("❌ Connection Error:", err));

// 2. Enhanced Schema
const serviceSchema = new mongoose.Schema({
    title: String,
    slug: { type: String, unique: true },
    category: String,
    price: String,
    description: String, // Short for cards
    details: String,     // Long for details page
    features: [String],  // Bullet points
    status: { type: String, default: 'active' }
});
const Service = mongoose.model('Service', serviceSchema);

// 3. API Routes
app.get('/services', async (req, res) => {
    const data = await Service.find({ status: 'active' });
    res.json(data);
});

app.get('/services/:slug', async (req, res) => {
    const service = await Service.findOne({ slug: req.params.slug });
    service ? res.json(service) : res.status(404).json({ msg: "Not found" });
});

// 4. Professional Seeder
const seedDB = async () => {
    await Service.deleteMany({});
    await Service.create([
        {
            title: "Enterprise Web Development",
            slug: "web-dev",
            category: "Web",
            price: "$1,999",
            description: "Scalable, high-performance web applications built with the MERN stack.",
            details: "Our web development service focuses on creating high-speed, secure, and scalable digital solutions. We utilize React.js for the frontend and Node.js for the backend to ensure a seamless user experience. Every project includes a custom CMS, SEO optimization, and 24/7 technical support.",
            features: ["Custom UI/UX Design", "Responsive Layouts", "API Integration", "SEO Optimization"],
        },
        {
            title: "Premium UI/UX Design",
            slug: "ui-design",
            category: "Design",
            price: "$899",
            description: "Modern, user-centric interfaces designed for maximum conversion.",
            details: "We don't just design; we create experiences. Using Figma and Adobe Creative Suite, we build interactive prototypes that allow you to visualize your product before a single line of code is written. Our designs focus on modern aesthetics like Glassmorphism and dark mode luxury.",
            features: ["User Research", "Wireframing", "High-Fidelity Prototypes", "Brand Identity"],
        },
        {
            title: "Mobile App Solutions",
            slug: "mobile-app",
            category: "Mobile",
            price: "$2,499",
            description: "Native-quality mobile experiences for iOS and Android platforms.",
            details: "Reach your users on the go with our React Native mobile solutions. We specialize in real-time applications involving push notifications, offline storage, and complex animations. We handle everything from the initial sketch to App Store and Play Store deployment.",
            features: ["Cross-Platform Support", "Push Notifications", "App Store Deployment", "Offline Functionality"],
        }
    ]);
    console.log("🌱 Database Seeded with Rich Content!");
};
seedDB();

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));