import { CATEGORIES_DATA } from './categoriesData'

const toSub = (cat) => ({
  slug: cat.id,
  title: cat.name,
  subtitle: cat.desc,
  href: `#categories/${cat.id}`,
  image: cat.image,
  badge: cat.badge,
})

const byGroup = (groupName) =>
  CATEGORIES_DATA.filter((c) => c.group === groupName).map(toSub)

export const navigationData = [
  {
    id: 'shop',
    title: 'Shop',
    href: '#categories',
    isMegaMenu: true,
    viewAllHref: '#categories',
    subcategories: CATEGORIES_DATA.map(toSub),
  },
  {
    id: 'navigation',
    title: 'Navigation',
    href: '#categories?group=Navigation%20%26%20Cockpit',
    isMegaMenu: true,
    viewAllHref: '#categories?group=Navigation%20%26%20Cockpit',
    subcategories: byGroup('Navigation & Cockpit'),
  },
  {
    id: 'communication',
    title: 'Communication',
    href: '#categories?group=Audio%20%26%20Comms',
    isMegaMenu: true,
    viewAllHref: '#categories?group=Audio%20%26%20Comms',
    subcategories: byGroup('Audio & Comms'),
  },
  {
    id: 'lighting',
    title: 'Lighting',
    href: '#categories?group=Lighting%20%26%20Safety',
    isMegaMenu: true,
    viewAllHref: '#categories?group=Lighting%20%26%20Safety',
    subcategories: byGroup('Lighting & Safety'),
  },
  {
    id: 'accessories',
    title: 'Accessories',
    href: '#categories?group=Accessories%20%26%20Touring',
    isMegaMenu: true,
    viewAllHref: '#categories?group=Accessories%20%26%20Touring',
    subcategories: byGroup('Accessories & Touring'),
  },
  {
    id: 'touring-gears',
    title: 'Touring Gears',
    href: '#categories?group=Touring%20Gears',
    isMegaMenu: true,
    viewAllHref: '#categories?group=Touring%20Gears',
    subcategories: byGroup('Touring Gears'),
  },
  {
    id: 'story',
    title: 'Our Story',
    href: '#about',
  },
]
