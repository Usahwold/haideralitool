
import { StyleCategory } from './types';

const PROMPT_PREFIX = "A photorealistic image of the person. IMPORTANT: Keep the person's face and identity exactly the same as in the original photo. Do not distort or change their facial features. The final result should look like a real, high-quality photograph, not AI-generated. The person should be transformed into a";

export const STYLE_CATEGORIES: StyleCategory[] = [
  {
    name: 'Professional / Career',
    styles: [
      { name: 'CEO / Executive', prompt: `${PROMPT_PREFIX} CEO in a sharp, modern suit, posing in a high-rise corporate office with a city view.` },
      { name: 'Lawyer', prompt: `${PROMPT_PREFIX} lawyer in professional courtroom attire, standing in a classic, wood-paneled courtroom.` },
      { name: 'Doctor', prompt: `${PROMPT_PREFIX} doctor in a white medical coat with a stethoscope, in a clean, bright hospital setting.` },
      { name: 'Engineer', prompt: `${PROMPT_PREFIX} civil engineer wearing a hard hat and safety vest, on a construction site with blueprints.` },
      { name: 'Professor', prompt: `${PROMPT_PREFIX} university professor in a tweed jacket, in a lecture hall with a chalkboard background.` },
    ],
  },
  {
    name: 'Fashion & Lifestyle',
    styles: [
      { name: 'Luxury Fashion Model', prompt: `${PROMPT_PREFIX} luxury fashion model on a magazine cover shoot, wearing haute couture in a studio setting.` },
      { name: 'Streetwear Style', prompt: `${PROMPT_PREFIX} model in trendy urban streetwear, posing in a gritty, graffiti-covered alley.` },
      { name: 'Runway Model', prompt: `${PROMPT_PREFIX} high-fashion runway model walking the catwalk during a fashion show.` },
      { name: 'Elegant Evening Wear', prompt: `${PROMPT_PREFIX} person in an elegant evening dress or tuxedo, attending a glamorous gala.` },
      { name: 'Summer Beach Style', prompt: `${PROMPT_PREFIX} person in stylish swimwear and sunglasses, on a beautiful tropical beach at sunset.` },
      { name: 'Winter Coat', prompt: `${PROMPT_PREFIX} person wearing a luxurious winter coat and scarf in a snowy, scenic city park.` },
    ],
  },
  {
    name: 'Sports & Fitness',
    styles: [
      { name: 'Gym Athlete', prompt: `${PROMPT_PREFIX} gym athlete in modern workout clothes, lifting weights in a well-equipped fitness center.` },
      { name: 'Boxer', prompt: `${PROMPT_PREFIX} boxer with gloves and shorts, in a classic boxing ring, looking focused and determined.` },
      { name: 'Soccer Player', prompt: `${PROMPT_PREFIX} professional soccer player in team uniform on a brightly lit stadium field.` },
      { name: 'Basketball Player', prompt: `${PROMPT_PREFIX} basketball player in full uniform, dribbling a ball on an indoor court.` },
      { name: 'Yoga Instructor', prompt: `${PROMPT_PREFIX} yoga instructor in a peaceful, zen yoga studio, holding a serene pose.` },
    ],
  },
  {
    name: 'Cultural & Traditional',
    styles: [
      { name: 'Indian Traditional', prompt: `${PROMPT_PREFIX} person wearing elegant traditional Indian attire like a saree or sherwani, at a festive celebration.` },
      { name: 'Japanese Kimono', prompt: `${PROMPT_PREFIX} person in a beautiful, traditional Japanese kimono, in a serene garden with cherry blossoms.` },
      { name: 'Western Cowboy', prompt: `${PROMPT_PREFIX} rugged cowboy with a hat and leather jacket, on a horse in the American West.` },
      { name: 'African Traditional', prompt: `${PROMPT_PREFIX} person in vibrant, traditional African dress with intricate patterns, in a village setting.` },
      { name: 'Middle Eastern', prompt: `${PROMPT_PREFIX} person wearing a traditional thobe or abaya, in a stunning desert landscape at dusk.` },
    ],
  },
  {
    name: 'Creative & Fun',
    styles: [
      { name: 'Movie Star', prompt: `${PROMPT_PREFIX} glamorous movie star on the red carpet, with paparazzi flashbulbs in the background.` },
      { name: 'Rockstar', prompt: `${PROMPT_PREFIX} rockstar musician with a guitar, performing on a concert stage with dramatic lighting.` },
      { name: 'Pilot', prompt: `${PROMPT_PREFIX} airline pilot in full uniform, sitting in the cockpit of an airplane.` },
      { name: 'Sci-fi Hero', prompt: `${PROMPT_PREFIX} sci-fi hero wearing a sleek, futuristic suit, on the bridge of a spaceship.` },
      { name: 'Medieval Royalty', prompt: `${PROMPT_PREFIX} medieval king or queen in opulent royal attire, seated on a throne in a grand castle hall.` },
    ],
  },
];
