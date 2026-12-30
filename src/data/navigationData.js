import { CATEGORIES_DATA } from './categoriesData'

const toSub = (cat) => ({
  slug: cat.id,
  title: cat.name,
  subtitle: cat.desc,
  href: `#categories/${cat.id}`,
  image: cat.image,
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
    title: 'Intercoms & Aux Lights',
    href: '#categories?group=Intercoms%20%26%20Aux%20Lights',
    isMegaMenu: true,
    viewAllHref: '#categories?group=Intercoms%20%26%20Aux%20Lights',
    subcategories: byGroup('Intercoms & Aux Lights'),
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
    subcategories: byGroup('Touring Gears').filter((item) => item.slug !== 'moto-maps'),
  },
  {
    id: 'moto-maps',
    title: 'MOTO Maps',
    href: '#moto-maps',
  },
  {
    id: 'story',
    title: 'Our Story',
    href: '#about',
  },
]
