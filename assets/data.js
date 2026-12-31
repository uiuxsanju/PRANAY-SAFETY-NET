'use strict';
// Page content used by the site and by tools/build.js. Run `node tools/build.js` after any change here.
// name, photo, short text, what we check
const services = [
  ['Balcony safety nets', 'balcony', 'Mesh cut to the shape of your balcony, including corners and side openings.', 'Tell us about railings, planters and any existing grills. We’ll review the edges and suggest a mesh and fixing layout that suits the opening.'],
  ['Invisible grills', 'grill', 'Slim vertical steel cables for balconies and windows with a clear view.', 'Compare cable spacing and frame finishes on site. We check the mounting surfaces and discuss access for cleaning and window operation.'],
  ['Pigeon and bird nets', 'pigeon', 'Netting for ledges, utility areas and other places where birds roost.', 'Show us the ledges, pipes and AC units around the opening. We plan coverage around them while allowing access for servicing.'],
  ['Pet safety nets', 'pet', 'Custom mesh for balconies, windows and utility spaces in homes with pets.', 'Tell us about your pet, the openings and any chewing or climbing habits so we can discuss suitable materials and maintenance.'],
  ['Staircase safety nets', 'staircase', 'Shaped panels for stair rails, open landings and indoor stairwells.', 'We check the slope of the stairs, the gaps between rails and which sections need to stay clear for handrail access.'],
  ['Mosquito screens', 'mosquito', 'Fine insect mesh for openable windows, doors and ventilation panels.', 'Let us know whether your windows slide or swing. We measure the frame and discuss fixed or removable mesh and handle clearance.'],
  ['Duct area nets', 'duct', 'Made-to-measure panels for open shafts and apartment utility ducts.', 'We review the shaft edges, service pipes and maintenance access with your building representative before planning the layout.'],
  ['Cricket practice nets', 'cricket', 'Side and overhead nets for practice pitches, academies and box cricket.', 'Share the pitch length, available height and support locations. We’ll discuss side panels, roof netting and entry points.'],
  ['Sports and turf nets', 'turf', 'Perimeter and overhead netting for turfs, courts and school grounds.', 'Tell us the sport and the size of the playing area. We’ll review the posts, entry points and clearances for lights and equipment.']
];

// To add real work photos: put the file in assets/ and add a line here. true = wide.
const gallery = [
  ['Invisible grill on a long balcony', 'invisible-grill.webp', true],
  ['Bird netting on a ledge', 'pigeon.webp'],
  ['Cricket practice cage', 'cricket.webp'],
  ['Balcony safety net', 'balcony-net.webp', true],
  ['Staircase net', 'staircase.webp'],
  ['Balcony net for a pet', 'pet.webp'],
  ['Turf perimeter net', 'turf.webp'],
  ['Duct area net', 'duct.webp']
];
