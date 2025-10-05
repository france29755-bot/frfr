export interface Product {
  id: string
  name: string
  slug: string
  category: string
  shortDescription: string
  price: number
  rating: number
  reviewCount: number
  imageUrl: string
  hopelink: string
  featured?: boolean
}

export interface ProductDetail extends Product {
  longDescription: string
  benefits: string[]
  features: string[]
  faq: { question: string; answer: string }[]
  testimonials: { name: string; role: string; content: string; rating: number }[]
  tutorial?: {
    title: string
    steps: { title: string; description: string }[]
  }
}

// Sample products data - Replace with your actual ClickBank products
export const products: ProductDetail[] = [
  {
    id: "1",
    name: "Ultimate Weight Loss System",
    slug: "ultimate-weight-loss-system",
    category: "Health & Fitness",
    shortDescription: "Transform your body in 90 days with our proven weight loss program",
    longDescription:
      "Discover the revolutionary weight loss system that has helped over 50,000 people achieve their dream body. Our comprehensive program combines cutting-edge nutrition science with effective workout routines designed for sustainable results.",
    price: 47,
    rating: 4.8,
    reviewCount: 2847,
    imageUrl: "/fitness-weight-loss-transformation.jpg",
    hopelink: "https://hop.clickbank.net/?affiliate=YOUR_ID&vendor=PRODUCT_ID",
    featured: true,
    benefits: [
      "Lose 15-30 pounds in the first 90 days",
      "Boost your metabolism naturally",
      "No extreme dieting or starvation",
      "Lifetime access to all materials",
      "60-day money-back guarantee",
    ],
    features: [
      "Personalized meal plans",
      "Video workout library (100+ exercises)",
      "Progress tracking app",
      "Private community support",
      "Weekly coaching calls",
    ],
    faq: [
      {
        question: "How quickly will I see results?",
        answer:
          "Most users report visible changes within the first 2-3 weeks. Significant transformations typically occur within 60-90 days when following the program consistently.",
      },
      {
        question: "Do I need gym equipment?",
        answer:
          "No! Our program includes both gym and home workout options. You can achieve great results with just bodyweight exercises or minimal equipment.",
      },
      {
        question: "Is this suitable for beginners?",
        answer:
          "The program is designed for all fitness levels with modifications for beginners and advanced options for experienced athletes.",
      },
      {
        question: "What if it doesn't work for me?",
        answer:
          "We offer a 60-day money-back guarantee. If you're not satisfied with your results, simply contact us for a full refund.",
      },
    ],
    testimonials: [
      {
        name: "Sarah Johnson",
        role: "Lost 28 lbs in 3 months",
        content:
          "This program changed my life! I've tried countless diets before, but this is the only one that actually worked and felt sustainable. The support community is amazing!",
        rating: 5,
      },
      {
        name: "Michael Chen",
        role: "Lost 35 lbs in 4 months",
        content:
          "As a busy professional, I needed something that fit my schedule. This program is flexible and the results speak for themselves. Highly recommended!",
        rating: 5,
      },
      {
        name: "Emily Rodriguez",
        role: "Lost 22 lbs in 2.5 months",
        content:
          "The meal plans are delicious and easy to follow. I never felt like I was on a diet. The weight just came off naturally!",
        rating: 5,
      },
    ],
    tutorial: {
      title: "How to Get Started",
      steps: [
        {
          title: "Step 1: Complete Your Assessment",
          description:
            "Fill out our quick fitness assessment to get your personalized plan tailored to your goals and current fitness level.",
        },
        {
          title: "Step 2: Access Your Dashboard",
          description:
            "Log into your member area and download the mobile app to access all your meal plans, workouts, and tracking tools.",
        },
        {
          title: "Step 3: Start Your First Week",
          description:
            "Follow your customized meal plan and complete your first workout. The program gradually increases in intensity.",
        },
        {
          title: "Step 4: Track Your Progress",
          description:
            "Use our app to log your meals, workouts, and measurements. Watch your transformation unfold week by week.",
        },
      ],
    },
  },
  {
    id: "2",
    name: "Digital Marketing Mastery",
    slug: "digital-marketing-mastery",
    category: "Business & Marketing",
    shortDescription: "Learn proven strategies to grow your online business and generate passive income",
    longDescription:
      "Master the art of digital marketing with our comprehensive course. Learn SEO, social media marketing, email campaigns, and conversion optimization from industry experts.",
    price: 97,
    rating: 4.9,
    reviewCount: 1523,
    imageUrl: "/digital-marketing-laptop-charts.jpg",
    hopelink: "https://hop.clickbank.net/?affiliate=YOUR_ID&vendor=PRODUCT_ID2",
    featured: true,
    benefits: [
      "Generate consistent online income",
      "Build a profitable online presence",
      "Master multiple marketing channels",
      "Lifetime course updates",
      "30-day money-back guarantee",
    ],
    features: [
      "12 comprehensive modules",
      "50+ video lessons",
      "Downloadable templates & tools",
      "Case studies from successful students",
      "Certificate of completion",
    ],
    faq: [
      {
        question: "Do I need prior marketing experience?",
        answer: "No experience required! We start with the fundamentals and gradually progress to advanced strategies.",
      },
      {
        question: "How long does it take to complete?",
        answer: "The course is self-paced. Most students complete it in 6-8 weeks, but you have lifetime access.",
      },
      {
        question: "Will this work for my industry?",
        answer:
          "Yes! The strategies taught are applicable to any industry or niche. We include examples from various sectors.",
      },
    ],
    testimonials: [
      {
        name: "David Thompson",
        role: "E-commerce Entrepreneur",
        content:
          "This course helped me triple my online sales in just 4 months. The strategies are practical and easy to implement.",
        rating: 5,
      },
      {
        name: "Lisa Martinez",
        role: "Freelance Consultant",
        content:
          "I went from struggling to find clients to having a waiting list. The marketing techniques really work!",
        rating: 5,
      },
    ],
  },
  {
    id: "3",
    name: "Guitar Mastery in 30 Days",
    slug: "guitar-mastery-30-days",
    category: "Music & Arts",
    shortDescription: "Play your favorite songs on guitar in just 30 days, even as a complete beginner",
    longDescription:
      "Our revolutionary guitar learning system makes it easy for anyone to play guitar. With step-by-step video lessons and our unique teaching method, you'll be playing songs you love in no time.",
    price: 67,
    rating: 4.7,
    reviewCount: 3241,
    imageUrl: "/acoustic-guitar-learning-music.jpg",
    hopelink: "https://hop.clickbank.net/?affiliate=YOUR_ID&vendor=PRODUCT_ID3",
    benefits: [
      "Play 10+ songs in your first month",
      "Learn at your own pace",
      "No music theory required",
      "Works for acoustic or electric guitar",
      "90-day money-back guarantee",
    ],
    features: [
      "100+ HD video lessons",
      "Chord library with 200+ chords",
      "Song tutorials for popular hits",
      "Practice backing tracks",
      "Mobile app access",
    ],
    faq: [
      {
        question: "I've never touched a guitar. Can I still learn?",
        answer: "This course is designed specifically for complete beginners. We start from the very basics.",
      },
      {
        question: "What type of guitar do I need?",
        answer: "Any guitar works! Whether you have an acoustic or electric guitar, the lessons apply to both.",
      },
      {
        question: "How much practice time is required?",
        answer:
          "We recommend 15-30 minutes daily, but you can progress at your own pace. Consistency is more important than duration.",
      },
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "Beginner Guitarist",
        content:
          "I always wanted to play guitar but thought I was too old. This course proved me wrong! I'm now playing songs for my family.",
        rating: 5,
      },
      {
        name: "Amanda Lee",
        role: "Music Enthusiast",
        content:
          "The teaching method is brilliant. Everything is broken down into simple, manageable steps. Highly recommend!",
        rating: 5,
      },
    ],
  },
  {
    id: "4",
    name: "Passive Income Blueprint",
    slug: "passive-income-blueprint",
    category: "Business & Finance",
    shortDescription: "Build multiple streams of passive income and achieve financial freedom",
    longDescription:
      "Discover the exact blueprint used by thousands to create sustainable passive income streams. Learn affiliate marketing, digital products, and automated business systems.",
    price: 127,
    rating: 4.8,
    reviewCount: 892,
    imageUrl: "/passive-income-money-laptop.jpg",
    hopelink: "https://hop.clickbank.net/?affiliate=YOUR_ID&vendor=PRODUCT_ID4",
    benefits: [
      "Create multiple income streams",
      "Work from anywhere in the world",
      "Scale your income without trading time",
      "Proven systems and templates",
      "60-day money-back guarantee",
    ],
    features: [
      "Complete business setup guides",
      "Traffic generation strategies",
      "Automation tools and software",
      "Live monthly Q&A sessions",
      "Private mastermind community",
    ],
    faq: [
      {
        question: "How much money do I need to start?",
        answer:
          "You can start with as little as $100. We show you low-cost strategies to get started and scale gradually.",
      },
      {
        question: "How long until I see income?",
        answer:
          "Results vary, but most students see their first income within 30-60 days. Building substantial passive income typically takes 6-12 months.",
      },
      {
        question: "Is this really passive?",
        answer:
          "It requires upfront work to set up systems, but once established, they generate income with minimal ongoing effort.",
      },
    ],
    testimonials: [
      {
        name: "Robert Kim",
        role: "Online Entrepreneur",
        content:
          "I now make more in passive income than my old 9-5 job. This blueprint gave me the freedom I always dreamed of.",
        rating: 5,
      },
    ],
  },
  {
    id: "5",
    name: "Keto Diet Complete Guide",
    slug: "keto-diet-complete-guide",
    category: "Health & Fitness",
    shortDescription: "Lose weight and boost energy with our comprehensive ketogenic diet program",
    longDescription:
      "Everything you need to succeed on the ketogenic diet. Includes meal plans, recipes, shopping lists, and expert guidance to help you achieve ketosis and transform your health.",
    price: 37,
    rating: 4.6,
    reviewCount: 4156,
    imageUrl: "/keto-diet-healthy-food.jpg",
    hopelink: "https://hop.clickbank.net/?affiliate=YOUR_ID&vendor=PRODUCT_ID5",
    benefits: [
      "Rapid weight loss results",
      "Increased energy and mental clarity",
      "Reduced cravings and hunger",
      "Delicious, easy-to-make recipes",
      "30-day money-back guarantee",
    ],
    features: [
      "90-day meal plan",
      "200+ keto recipes",
      "Shopping lists and prep guides",
      "Macro calculator tool",
      "Keto flu prevention guide",
    ],
    faq: [
      {
        question: "Is keto safe for everyone?",
        answer:
          "Keto is safe for most people, but we recommend consulting your doctor before starting any new diet, especially if you have medical conditions.",
      },
      {
        question: "Will I feel hungry on keto?",
        answer:
          "Most people report reduced hunger on keto due to the satiating nature of fats and proteins. The meal plans are designed to keep you satisfied.",
      },
    ],
    testimonials: [
      {
        name: "Jennifer Brown",
        role: "Lost 18 lbs in 6 weeks",
        content:
          "The recipes are amazing! I don't feel like I'm on a diet at all. My energy levels have never been better.",
        rating: 5,
      },
    ],
  },
  {
    id: "6",
    name: "Photography Masterclass",
    slug: "photography-masterclass",
    category: "Creative Arts",
    shortDescription: "Master professional photography techniques and start your photography business",
    longDescription:
      "Learn professional photography from award-winning photographers. Master camera settings, composition, lighting, editing, and business strategies to turn your passion into profit.",
    price: 87,
    rating: 4.9,
    reviewCount: 1678,
    imageUrl: "/professional-camera-photography.jpg",
    hopelink: "https://hop.clickbank.net/?affiliate=YOUR_ID&vendor=PRODUCT_ID6",
    benefits: [
      "Shoot like a professional",
      "Master any camera or smartphone",
      "Build a profitable photography business",
      "Lifetime access to all content",
      "60-day money-back guarantee",
    ],
    features: [
      "15 hours of video training",
      "Lightroom & Photoshop tutorials",
      "Business startup templates",
      "Client contract templates",
      "Pricing guide for photographers",
    ],
    faq: [
      {
        question: "Do I need an expensive camera?",
        answer:
          "No! We teach you to take amazing photos with any camera, including smartphones. Technique matters more than equipment.",
      },
      {
        question: "Can I really start a photography business?",
        answer:
          "Yes! We include complete business training, from finding clients to pricing your services and marketing yourself.",
      },
    ],
    testimonials: [
      {
        name: "Marcus Johnson",
        role: "Professional Photographer",
        content:
          "This course took my photography from hobby to full-time career. The business section alone was worth the investment.",
        rating: 5,
      },
    ],
  },
]

export function getProducts(): Product[] {
  return products
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductCategories(): string[] {
  return Array.from(new Set(products.map((p) => p.category)))
}
