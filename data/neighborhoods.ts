// Milton neighbourhoods referenced by the Town's Official Plan and mature-neighbourhood study.
// https://www.milton.ca/en/business-and-development/resources/Official-Plan/December2025_SchedulesMaps/Schedules-D2---I1.pdf
export const MILTON_AREAS = [
  { name: 'Campbellville', detail: 'For Campbellville projects within rural Milton, include site access, parking and room dimensions when arranging an assessment.' },
  { name: 'Brookville', detail: 'Brookville homeowners can request ceiling and drywall work as part of a room update or a larger renovation. Share access details and any existing material reports.' },
  { name: 'Moffat', detail: 'For a Moffat property, include the building age, ceiling condition and access requirements when discussing removal or refinishing.' },
  { name: 'Nassagaweya', detail: 'For properties in Milton’s rural Nassagaweya area, confirm your location and the rooms involved so travel, access and project scope can be planned together.' },
  { name: 'Old Milton', detail: 'For renovations around the historic town centre, plan the ceiling finish alongside existing plaster, trim and room-to-room transitions.' },
  { name: 'Mountain View', detail: 'For an established Mountain View home, include existing ceiling repairs and painted texture in the initial assessment.' },
  { name: 'Dorset Park', detail: 'Dorset Park lies between Steeles Avenue and Main Street East. Share ceiling photos from each room so repairs and texture removal can be scoped together.' },
  { name: 'Bronte Meadows', detail: 'For projects near Bronte Street and Derry Road, confirm furniture access, floor protection and the rooms that need to remain usable during work.' },
  { name: 'Timberlea', detail: 'In Timberlea, between Main Street East and Derry Road, ceiling smoothing can be planned with wall repairs and repainting to avoid separate finishing visits.' },
  { name: 'Fallingbrook', detail: 'For homes in Fallingbrook, include the condition of older finishes and any previous patchwork when requesting a ceiling estimate.' },
  { name: 'Forest Grove', detail: 'Forest Grove homeowners can request a room-by-room scope for ceiling removal, drywall repairs and paint-ready finishing.' },
  { name: 'Valley View', detail: 'For a Valley View renovation, note any stains, cracks or changes in ceiling height so the quote includes the right preparation.' },
  { name: 'Dempsey', detail: 'For Dempsey projects, discuss parking, access and occupied rooms before scheduling drywall or ceiling work.' },
  { name: 'Clarke', detail: 'In Clarke, coordinate ceiling refinishing with lighting changes so fixture openings can be repaired before the final finish.' },
  { name: 'Beaty', detail: 'For Beaty homes, tell us whether the work covers one room or connected ceilings; continuous surfaces need a consistent finish.' },
  { name: 'Coates', detail: 'Coates renovation quotes can combine ceiling smoothing, drywall patching and interior painting in one clearly defined scope.' },
  { name: 'Willmott', detail: 'For Willmott projects around Farmstead Drive, include stairwell heights and access details when sending ceiling photos.' },
  { name: 'Scott', detail: 'For Scott homes, check the ceiling in daylight and include wide-angle photos that show windows, bulkheads and adjoining rooms.' },
  { name: 'Harrison', detail: 'Harrison homeowners can plan popcorn removal or texture repairs around flooring installation and final decorating.' },
  { name: 'Ford', detail: 'In Ford, drywall and ceiling repair estimates can include fixture cut-outs, damaged seams and preparation for repainting.' },
  { name: 'Cobban', detail: 'For Cobban projects, identify the desired result: a local patch, a complete ceiling refinish or coordinated wall and ceiling painting.' },
  { name: 'Walker', detail: 'Walker homeowners can send room measurements and ceiling photos to discuss preparation, access and finish options.' },
  { name: 'Bowes', detail: 'For Bowes projects, confirm the full work area and whether the ceiling needs matching texture or a new smooth finish.' },
  { name: 'Milton Heights', detail: 'For Milton Heights homes, include property access and the condition of existing surfaces when planning ceiling and drywall work.' },
];
export const MILTON_NEIGHBORHOODS = MILTON_AREAS.map(area => area.name);
export const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const fromSlug = (slug: string) => MILTON_AREAS.find(area => toSlug(area.name) === slug)?.name;
