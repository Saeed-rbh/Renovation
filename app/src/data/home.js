// Homepage content. Photos live in public/home/.
// The four tour photos (ext, liv, kit, bath) are free-licence Unsplash images,
// not Homev projects, so the tour always carries the "Inspiration images" note:
// unsplash.com/photos/4vioYQ9Nn9Y, P8bfUTu6E8I, kAa2xEs_jZo, N03PjHWOEFA
export const tourCaptions = [
    { title: 'Living spaces', text: 'Open plans, custom millwork and new floors.' },
    { title: 'Kitchens', text: 'Layout, cabinets, stone and lighting.' },
    { title: 'Bathrooms', text: 'Walk-in showers, tile and vanities.' },
];

// Real projects shown on the homepage, in order. The first card is the large one.
// `slug` is the project's page under /projects/.
export const featuredProjects = [
    { slug: '116-kennard-ave', image: 'kennard', name: '116 Kennard Ave', city: 'North York', alt: 'Open staircase with glass railing' },
    { slug: '33-baymark-road', image: 'baymark', name: '33 Baymark Road', city: 'Markham', alt: 'Renovated house exterior at dusk' },
    { slug: '602-appleby-line', image: 'appleby', name: '602 Appleby Line', city: 'Burlington', alt: 'Open living and dining space' },
    { slug: '370-wallace-ave', image: 'wallace', name: '370 Wallace Ave', city: 'Toronto', alt: 'Bright furnished living room' },
    { slug: '200-bingham-ave', image: 'bingham', name: '200 Bingham Ave', city: 'East York', alt: 'White kitchen with an island' },
    { slug: '14-foundry-ave', image: 'foundry', name: '14 Foundry Ave', city: 'Toronto', alt: 'Kitchen with a stone-look peninsula' },
    { slug: '76-roxborough-lane', image: 'roxborough', name: '76 Roxborough Lane', city: 'Thornhill', alt: 'White kitchen with a stainless range' },
    { slug: '90-mcrea-drive', image: 'mcrea-kitchen', name: '90 Mcrea Drive', city: 'East York', alt: 'Galley kitchen with navy cabinets and marble-look counters' },
    { slug: '1531-arcadia-sq', image: 'arcadia', name: '1531 Arcadia Sq', city: 'Pickering', alt: 'White kitchen with glass cabinets' },
];

export const homeServices = [
    ['Kitchens', 'kitchen'],
    ['Bathrooms', 'bathroom'],
    ['Basements', 'basement-finishing'],
    ['Structural work and beams', 'structural-work-beam-installation'],
    ['Home additions', 'home-additions'],
    ['Flooring', 'flooring-installation'],
    ['Custom carpentry', 'custom-carpentry-millwork'],
    ['Painting and finishing', 'painting-finishing'],
    ['Heating and cooling', 'heating-cooling-hvac'],
];
