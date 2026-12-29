// Extra content for each service page, keyed by the page slug. The title,
// description and features come from the database (Admin → Services); this adds
// what people and AI assistants look for next: answers, past projects, guides.
//   name      full service name for the page heading, title and structured data
//   projects  slugs of projects whose published write-up shows this work
//   guides    slugs from guides.js
//   faq       shown on the page and as FAQPage structured data
// Keep answers factual: no prices, timelines or guarantees that Homev has not
// confirmed. A service without an entry here still renders normally.
export const serviceExtras = {
    'kitchen': {
        name: 'Kitchen Renovation',
        projects: ['370-wallace-ave', '14-foundry-ave', '602-appleby-line'],
        guides: ['kitchen-cabinet-refacing-vs-replacing', 'quartz-vs-granite-countertops', 'renovations-that-need-a-building-permit-toronto'],
        faq: [
            { q: 'What affects the cost of a kitchen renovation?', a: 'The biggest factors are the cabinets (stock, semi-custom or custom), the countertop material, the size of the kitchen, and whether plumbing, wiring or walls have to move. Keeping the existing layout usually costs less than changing it. We visit the site and give you an itemized quote, so you can see what each part costs before deciding.' },
            { q: 'Do I need a permit to renovate my kitchen in Toronto?', a: 'Replacing cabinets and countertops without moving plumbing or walls usually does not need a building permit. Moving the sink, changing drains or removing a load-bearing wall does. New circuits and pot lights are handled separately through the Electrical Safety Authority (ESA).' },
            { q: 'Should I reface or replace my kitchen cabinets?', a: 'Refacing makes sense when the cabinet boxes are solid, square and dry and you like the layout. If the boxes are damaged or you want a different layout, replacing them is usually the better choice. We do both.' },
        ],
    },
    'bathroom': {
        name: 'Bathroom Renovation',
        projects: ['20-boake-st', '370-wallace-ave', '14-foundry-ave'],
        guides: ['tub-to-shower-conversion', 'renovations-that-need-a-building-permit-toronto', 'how-to-choose-a-renovation-contractor'],
        faq: [
            { q: 'What affects the cost of a bathroom renovation?', a: 'The main factors are the size of the room, how much tile there is, the shower or tub you choose, the fixtures, and whether drains have to move. Hidden water damage found during demolition can also add work. We give you a clear quote before work starts.' },
            { q: 'Can you replace a bathtub with a walk-in shower?', a: 'Yes. We replaced the old tub with a walk-in shower at both 20 Boake St and 370 Wallace Ave in Toronto. The shower needs a proper waterproofing system behind the tile and the correct slope to the drain.' },
            { q: 'Do I need a permit to renovate a bathroom in Toronto?', a: 'Replacing fixtures in the same location often does not need one. Adding a new bathroom, moving or adding drains, or changing the floor structure usually does. Check with the City of Toronto for your exact plan.' },
        ],
    },
    'basement-finishing': {
        name: 'Basement Finishing & Legal Basement Apartments',
        projects: ['20-boake-st', '602-appleby-line', '76-roxborough-lane'],
        guides: ['basement-finishing-cost-toronto', 'legal-basement-apartment-cost-toronto', 'basement-legalization-steps-toronto', 'basement-apartment-fire-separation', 'what-is-an-egress-window', 'basement-apartment-separate-entrance', 'basement-insulation-guide', 'foundation-waterproofing-guide', 'sump-pump-backwater-valve-guide', 'underpinning-vs-bench-footing'],
        faq: [
            { q: 'Can Homev legalize an existing basement apartment?', a: 'Yes. At 20 Boake St in Toronto we legalized and renovated a dated basement in a semi-detached home: fire separation from the main house, new egress windows in the bedrooms, interconnected smoke alarms, and a new kitchen, bathroom, floors and stairs.' },
            { q: 'What does a basement need to be a legal apartment in Toronto?', a: 'It needs a building permit, fire separation between the two units, a safe way out, a proper egress window in the bedrooms, and interconnected smoke alarms, with carbon monoxide alarms where they are required. Ceiling height and zoning also matter. Your permit drawings confirm what applies to your house.' },
            { q: 'What affects the cost of finishing a basement?', a: 'The main factors are the size, whether you add a bathroom or kitchen, the insulation and moisture work needed, and whether it will be a legal second unit. A legal suite costs more than a rec room because of fire separation, egress windows and permits. We assess the space first and then give you an itemized quote.' },
            { q: 'Do I need a permit to finish my basement in Toronto?', a: 'Often, yes. Adding a bathroom, building walls that create new rooms, changing the structure or creating a second unit all need a permit. Purely cosmetic updates to a finished basement usually do not.' },
            { q: 'How long does a legal basement conversion take?', a: 'Drawings and permit review usually take several weeks, depending on the city. Construction depends on the starting condition. On one of our recent projects, it took about two months from demolition to the final walkthrough.' },
        ],
    },
    'home-additions': {
        name: 'Home Additions',
        projects: ['602-appleby-line'],
        guides: ['home-additions-guide', 'garden-suites-toronto-guide', 'renovations-that-need-a-building-permit-toronto'],
        faq: [
            { q: 'Do I need a permit for a home addition in Toronto?', a: 'Yes. An addition needs a building permit, reviewed against zoning and the Ontario Building Code. If the design does not meet every zoning rule, you first need a minor variance from the Committee of Adjustment. We help coordinate the drawings and permits.' },
            { q: 'Can you add a second storey to a bungalow?', a: 'Often, yes. A structural engineer must first confirm that the existing walls and foundation can carry the new floor, or design reinforcement. Zoning limits on height and floor area also apply.' },
            { q: 'What affects the cost of an addition?', a: 'Size, foundation work, whether it is one or two storeys, structural changes to the existing house, and whether it includes a kitchen or bathroom. Drawings, permits and engineering are part of the budget too.' },
        ],
    },
    'structural-work-beam-installation': {
        name: 'Load-Bearing Wall Removal & Beam Installation',
        projects: ['602-appleby-line'],
        guides: ['removing-a-load-bearing-wall-toronto', 'renovations-that-need-a-building-permit-toronto', 'underpinning-vs-bench-footing', 'home-additions-guide'],
        faq: [
            { q: 'Can a load-bearing wall be removed?', a: 'Usually, yes, if a properly sized beam and posts carry the load down to the foundation. At 602 Appleby Line in Burlington we removed multiple load-bearing walls and installed engineered LVL beams to open up the main floor.' },
            { q: 'Do I need a permit to remove a wall in Toronto?', a: 'You need a building permit to remove or change a load-bearing wall. A truly non-structural wall may not need one, but walls often hide ducts, plumbing or fire separations, so have it checked first.' },
            { q: 'How do I know if a wall is load-bearing?', a: 'Clues include a wall that runs across the floor joists, sits near the middle of the house or lines up with a beam or wall below. None of these is proof, so have a structural engineer or experienced contractor confirm it before you open anything.' },
        ],
    },
    'flooring-installation': {
        name: 'Flooring Installation',
        projects: ['14-foundry-ave', '370-wallace-ave', '20-boake-st'],
        guides: ['vinyl-plank-vs-laminate-vs-engineered-hardwood', 'basement-insulation-guide'],
        faq: [
            { q: 'What is the best flooring for a basement?', a: 'For most basements on concrete, vinyl plank is a good choice because water does not damage the planks. The basement still has to be dry first, and the slab should be tested for moisture.' },
            { q: 'What affects the cost of new flooring?', a: 'The material, the area, removing the old floor, and how much the subfloor needs to be levelled or repaired. Stairs, transitions and baseboards are extra work. You can get a rough number with our online estimator.' },
            { q: 'Can you match the stairs to a new floor?', a: 'Yes. At 14 Foundry Ave in Toronto we installed new flooring through the whole home and put new treads on all 14 stairs to match it.' },
        ],
    },
    'painting-finishing': {
        name: 'Interior Painting & Finishing',
        projects: ['14-foundry-ave'],
        guides: ['popcorn-ceiling-removal'],
        faq: [
            { q: 'Do you remove popcorn ceilings?', a: 'Yes. At 14 Foundry Ave in Toronto we removed the popcorn ceilings throughout and skim-coated them smooth before painting. Older texture should be tested for asbestos before anyone scrapes or sands it.' },
            { q: 'Do you repair drywall before painting?', a: 'Yes. We patch holes and cracks, repair damaged drywall, sand, caulk and prime before the finish coats. Good preparation is most of what makes a paint job look clean.' },
            { q: 'Can I stay at home while you paint?', a: 'In most cases, yes. We work room by room and protect floors and furniture, so you can keep using the rest of the house.' },
        ],
    },
    'custom-carpentry-millwork': {
        name: 'Custom Carpentry & Millwork',
        projects: ['370-wallace-ave', '14-foundry-ave'],
        guides: ['kitchen-cabinet-refacing-vs-replacing'],
        faq: [
            { q: 'Do you build custom closets?', a: 'Yes. At 370 Wallace Ave we built a custom walk-in closet with hanging space, shelving and drawers, and at 14 Foundry Ave we upgraded a walk-in closet with a built-in system. Both homes are in Toronto.' },
            { q: 'What kind of built-ins can you make?', a: 'Wall units and entertainment centres, bookshelves, window benches, mudroom lockers, closets and custom cabinetry. Each piece is measured for the room, including awkward corners and sloped ceilings.' },
            { q: 'What affects the cost of custom millwork?', a: 'The size and detail of the piece, the material, the finish (painted or stained), and hardware such as drawers and soft-close hinges.' },
        ],
    },
    'heating-cooling-hvac': {
        name: 'Heating & Cooling (HVAC)',
        projects: [],
        guides: ['basement-insulation-guide', 'smoke-carbon-monoxide-alarms-ontario', 'home-additions-guide'],
        faq: [
            { q: 'Does ductwork need to change when I finish a basement or build an addition?', a: 'Often, yes. New rooms need supply and return air, and the existing system has to be able to handle the extra space. It is best to plan this before framing, so ducts are not squeezed in at the end.' },
            { q: 'Do I need a permit for HVAC work in Toronto?', a: 'A new heating system or ductwork that changes the layout of the system usually needs a permit. A like-for-like equipment replacement often does not. Check with the City of Toronto for your project.' },
            { q: 'Who can work on gas lines in Ontario?', a: 'Gas work in Ontario must be done by a gas technician certified through the Technical Standards and Safety Authority (TSSA). Ask to see the certification before any gas work starts.' },
        ],
    },
};
