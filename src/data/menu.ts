export type CategoryId = 'burger' | 'pizza' | 'pasta' | 'salad' | 'desserts' | 'drinks'

export interface Category {
  id: CategoryId
  name: string
  image: string
}

export interface Dish {
  id: string
  name: string
  category: CategoryId
  price: number
  rating: number
  reviews: number
  image: string
  description: string
  calories: number
  prepTime: string
  popular?: boolean
}

const img = (name: string) => `/images/${name}.webp`

export const categories: Category[] = [
  { id: 'burger', name: 'Burger', image: img('cat-burger') },
  { id: 'pizza', name: 'Pizza', image: img('cat-pizza') },
  { id: 'pasta', name: 'Pasta', image: img('cat-pasta') },
  { id: 'salad', name: 'Salad', image: img('cat-salad') },
  { id: 'desserts', name: 'Desserts', image: img('cat-dessert') },
  { id: 'drinks', name: 'Drinks', image: img('cat-drinks') },
]

export const dishes: Dish[] = [
  {
    id: 'cheese-burger',
    name: 'Cheese Burger',
    category: 'burger',
    price: 8.99,
    rating: 4.8,
    reviews: 120,
    image: img('cheese-burger'),
    description:
      'Two juicy grilled beef patties, melted cheddar, crisp lettuce, tomato, pickles and our signature sauce on a toasted brioche bun.',
    calories: 720,
    prepTime: '15–20 min',
    popular: true,
  },
  {
    id: 'pepperoni-pizza',
    name: 'Pepperoni Pizza',
    category: 'pizza',
    price: 12.99,
    rating: 4.7,
    reviews: 98,
    image: img('pepperoni'),
    description:
      'Stone-baked thin crust topped with San Marzano tomato sauce, stretchy mozzarella and generous slices of spicy pepperoni.',
    calories: 980,
    prepTime: '20–25 min',
    popular: true,
  },
  {
    id: 'alfredo-pasta',
    name: 'Creamy Alfredo Pasta',
    category: 'pasta',
    price: 10.99,
    rating: 4.9,
    reviews: 132,
    image: img('alfredo'),
    description:
      'Silky parmesan cream sauce tossed with fresh pasta, cracked black pepper and crispy pancetta, finished with grated cheese.',
    calories: 810,
    prepTime: '15–20 min',
    popular: true,
  },
  {
    id: 'caesar-salad',
    name: 'Chicken Caesar Salad',
    category: 'salad',
    price: 9.99,
    rating: 4.6,
    reviews: 76,
    image: img('caesar'),
    description:
      'Crisp romaine, grilled chicken breast, garlic croutons, cherry tomatoes and shaved parmesan with classic Caesar dressing.',
    calories: 450,
    prepTime: '10–15 min',
    popular: true,
  },
  {
    id: 'classic-burger',
    name: 'Classic Beef Burger',
    category: 'burger',
    price: 7.49,
    rating: 4.6,
    reviews: 88,
    image: img('cat-burger'),
    description: 'Flame-grilled beef patty with fresh lettuce, tomato, red onion and house mayo on a sesame bun.',
    calories: 610,
    prepTime: '15 min',
  },
  {
    id: 'double-burger',
    name: 'Double Smash Burger',
    category: 'burger',
    price: 10.49,
    rating: 4.8,
    reviews: 64,
    image: img('double-burger'),
    description: 'Two smashed patties with caramelised edges, double American cheese and grilled onions.',
    calories: 890,
    prepTime: '15–20 min',
  },
  {
    id: 'bbq-pizza',
    name: 'BBQ Chicken Pizza',
    category: 'pizza',
    price: 13.49,
    rating: 4.7,
    reviews: 71,
    image: img('cat-pizza'),
    description: 'Smoky BBQ sauce, roasted chicken, red onion, mozzarella and fresh coriander.',
    calories: 940,
    prepTime: '20–25 min',
  },
  {
    id: 'shrimp-pasta',
    name: 'Spicy Shrimp Pasta',
    category: 'pasta',
    price: 13.99,
    rating: 4.8,
    reviews: 59,
    image: img('shrimp-pasta'),
    description: 'Spaghetti with garlic butter shrimp, chilli flakes, cherry tomatoes and parsley.',
    calories: 760,
    prepTime: '20 min',
  },
  {
    id: 'pesto-farfalle',
    name: 'Pesto Farfalle',
    category: 'pasta',
    price: 9.49,
    rating: 4.5,
    reviews: 47,
    image: img('cat-pasta'),
    description: 'Bow-tie pasta in basil pesto with sun-dried tomatoes, arugula and toasted pine nuts.',
    calories: 640,
    prepTime: '15 min',
  },
  {
    id: 'penne-primavera',
    name: 'Penne Primavera',
    category: 'pasta',
    price: 9.99,
    rating: 4.6,
    reviews: 52,
    image: img('penne'),
    description: 'Penne in a light cream sauce with roasted peppers, fresh herbs and parmesan.',
    calories: 690,
    prepTime: '15 min',
  },
  {
    id: 'garden-salad',
    name: 'Garden Fresh Salad',
    category: 'salad',
    price: 7.99,
    rating: 4.5,
    reviews: 40,
    image: img('cat-salad'),
    description: 'Mixed greens, cherry tomatoes, cucumber and red onion with a lemon-herb vinaigrette.',
    calories: 220,
    prepTime: '10 min',
  },
  {
    id: 'buddha-bowl',
    name: 'Rainbow Buddha Bowl',
    category: 'salad',
    price: 11.49,
    rating: 4.7,
    reviews: 66,
    image: img('salad-bowl'),
    description: 'Avocado, chickpeas, roasted sweet potato, red cabbage and greens with tahini dressing.',
    calories: 520,
    prepTime: '10–15 min',
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    category: 'desserts',
    price: 6.49,
    rating: 4.9,
    reviews: 104,
    image: img('cat-dessert'),
    description: 'Creamy New York cheesecake on a buttery biscuit base topped with blueberry compote.',
    calories: 430,
    prepTime: '5 min',
  },
  {
    id: 'raspberry-cake',
    name: 'Raspberry Layer Cake',
    category: 'desserts',
    price: 5.99,
    rating: 4.7,
    reviews: 58,
    image: img('cake'),
    description: 'Light sponge layered with vanilla cream and fresh raspberries.',
    calories: 390,
    prepTime: '5 min',
  },
  {
    id: 'oreo-sundae',
    name: 'Chocolate Oreo Sundae',
    category: 'desserts',
    price: 5.49,
    rating: 4.6,
    reviews: 45,
    image: img('sundae'),
    description: 'Vanilla ice cream, crushed Oreo, chocolate fudge and whipped cream.',
    calories: 560,
    prepTime: '5 min',
  },
  {
    id: 'lemonade',
    name: 'Fresh Mint Lemonade',
    category: 'drinks',
    price: 3.49,
    rating: 4.8,
    reviews: 93,
    image: img('cat-drinks'),
    description: 'Freshly squeezed lemons, mint leaves and a touch of honey over crushed ice.',
    calories: 120,
    prepTime: '5 min',
  },
  {
    id: 'mojito',
    name: 'Virgin Mojito',
    category: 'drinks',
    price: 3.99,
    rating: 4.7,
    reviews: 61,
    image: img('mojito'),
    description: 'Lime, fresh mint and sparkling soda — cool, crisp and alcohol-free.',
    calories: 90,
    prepTime: '5 min',
  },
  {
    id: 'iced-cola',
    name: 'Iced Cola',
    category: 'drinks',
    price: 2.49,
    rating: 4.5,
    reviews: 38,
    image: img('cola'),
    description: 'Ice-cold cola served with fresh lime wedges.',
    calories: 140,
    prepTime: '2 min',
  },
]

export const popularDishes = dishes.filter((d) => d.popular)

export const dishById = (id: string) => dishes.find((d) => d.id === id)

export interface Testimonial {
  name: string
  role: string
  avatar: string
  text: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'Food Blogger',
    avatar: img('av-sarah'),
    text: 'The food was amazing and delivered on time. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Michael Brown',
    role: 'Regular Customer',
    avatar: img('av-michael'),
    text: 'Great variety of dishes and excellent customer service. Will order again!',
    rating: 5,
  },
  {
    name: 'Emily Davis',
    role: 'Office Manager',
    avatar: img('av-emily'),
    text: 'Fresh, tasty and delivered hot! Yummy is my go-to food delivery.',
    rating: 5,
  },
]

export const FIRST_ORDER_DISCOUNT = 0.2
export const DELIVERY_FEE = 2.49
export const FREE_DELIVERY_THRESHOLD = 30
