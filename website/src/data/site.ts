import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true });
const photo = (name: string) => photos[`../assets/${name}.jpg`].default;

export const business = {
  name: 'Sri Bhramari Veda Puja Services',
  by: 'by Srivalli Astrology',
  phone: '9988678989',
  tel: 'tel:+919988678989',
  youtube: 'https://youtube.com/@srivalliastrology',
  logo: photo('logo'),
  founderPhoto: photo('about'),
};

export const whatsapp = (service = 'a puja service') =>
  `https://wa.me/919988678989?text=${encodeURIComponent(
    `Namaste, I would like to book ${service}. Please share the details.`,
  )}`;

export const nav = [
  { label: 'Pujas', href: '/pujas/' },
  { label: 'Yagams', href: '/yagams/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/book/#contact' },
];

export interface Ceremony {
  slug: string;
  name: string;
  price: string;
  text: string;
  photo: ImageMetadata;
}

const c = (slug: string, name: string, price: string, text: string): Ceremony => ({
  slug, name, price, text, photo: photo(slug),
});

export const pujas: Ceremony[] = [
  c('ganapathi-puja', 'Ganapathi Puja', 'From ₹2,000', 'Invoke Lord Ganesha to remove obstacles before any new beginning or auspicious event.'),
  c('house-ceremony', 'House Ceremony', 'From ₹15,000', 'Bless your new home with Gruhapravesham, Vastu puja and homam for peace and prosperity.'),
  c('marriage', 'Vivaham / Marriage Rituals', 'From ₹11,500', 'Complete Vedic wedding ceremonies performed with every traditional step and mantra.'),
  c('satyanarayana-vratam', 'Satyanarayana Vratam', 'From ₹5,500', 'The sacred vratam and katha for prosperity, harmony and fulfilment of family wishes.'),
  c('namakaranam', 'Namakaranam', 'From ₹3,000', 'A joyous naming ceremony for your little one, with blessings for a bright and healthy life.'),
  c('office-opening', 'Office Opening', 'From ₹11,000', 'Start your business or new office on an auspicious muhurtham with Ganapathi and Lakshmi puja.'),
  c('narayana-bali', 'Narayana Bali', 'From ₹21,000', 'A sacred ritual performed for the peace and liberation of departed souls of the family.'),
  c('pitru-shanti', 'Pitru Shanti', 'From ₹15,000', 'Seek the blessings of your ancestors and relieve Pitru dosha through proper shanti karmas.'),
  c('sarpa-dosha', 'Sarpa Dosha Nivarana', 'From ₹21,000', 'Remedial puja to pacify Sarpa and Naga doshas indicated in the horoscope.'),
  c('kuja-dosha', 'Kuja Dosha Nivarana', 'From ₹20,000', 'Shanti puja and homam to reduce the effects of Kuja dosha, especially for marriage matters.'),
];

export const yagams: Ceremony[] = [
  c('navagraha-shanti', 'All Navagraha Shanti', 'Price on request', 'Shanti for all nine planets to balance their influences and bring stability in life.'),
  c('sudarshana-yagam', 'Sudarshana Yagam', 'Price on request', 'Invoke Sri Sudarshana for protection from negativity, obstacles and unseen troubles.'),
  c('chandi-yagam', 'Chandi Yagam', 'Price on request', 'A powerful homam to Goddess Chandi for strength, courage and victory over difficulties.'),
  c('rudra-yagam', 'Rudra Yagam', 'Price on request', 'Rudra abhishekam and homam to Lord Shiva for health, peace and spiritual upliftment.'),
];

export const services = [
  'Gruhapravesham & Vastu Pujas',
  'Ganapathi Puja & Homam',
  'Satyanarayana Swamy Vratam',
  'Havan & Homam',
  'Marriage & Wedding Rituals',
  'Upanayanam',
  'Namakaranam & other family ceremonies',
  'Pitru Karyas & Shraddha rituals',
  'Special festival and devotional pujas',
  'Astrology and Muhurtham consultations',
];
