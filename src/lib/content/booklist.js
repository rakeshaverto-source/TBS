// Booklist content shape (editable in the admin under "Booklist"):
// {
//   badge, heading, session,
//   classes: [{ label, name, group, tables: [{ title, rows: [{ sr, title, publisher }] }] }]
// }
// group is one of: primary, middle, secondary, senior (decides which filter chip shows the class).
//
// Older saved data was an object keyed by class name ({ "Class I": { tables } }).
// normalizeBooklist converts that to the shape above so old saves keep working.

export const BOOKLIST_GROUPS = [
  { id: "primary", label: "Primary (Class 1 - 5)" },
  { id: "middle", label: "Middle School (Class 6 - 8)" },
  { id: "secondary", label: "Secondary (Class 9 - 10)" },
  { id: "senior", label: "Senior Secondary (11 - 12 Streams)" },
];

const LEGACY_CLASSES = [
  { name: "Class I", label: "Class 1", group: "primary" },
  { name: "Class II", label: "Class 2", group: "primary" },
  { name: "Class III", label: "Class 3", group: "primary" },
  { name: "Class IV", label: "Class 4", group: "primary" },
  { name: "Class V", label: "Class 5", group: "primary" },
  { name: "Class VI", label: "Class 6", group: "middle" },
  { name: "Class VII", label: "Class 7", group: "middle" },
  { name: "Class VIII", label: "Class 8", group: "middle" },
  { name: "Class IX", label: "Class 9", group: "secondary" },
  { name: "Class X", label: "Class 10", group: "secondary" },
  { name: "Class XI HUMANITIES", label: "Class 11 Humanities", group: "senior" },
  { name: "Class XI COMMERCE", label: "Class 11 Commerce", group: "senior" },
  { name: "Class XII HUMANITIES", label: "Class 12 Humanities", group: "senior" },
  { name: "Class XII COMMERCE", label: "Class 12 Commerce", group: "senior" },
];

const HEADER_DEFAULTS = {
  badge: "Official Prescribed Syllabi",
  heading: "BOOKLIST SESSION",
  session: "2026–27",
};

function convert(data) {
  if (!data || typeof data !== "object") return { ...HEADER_DEFAULTS, classes: [] };
  if (Array.isArray(data.classes)) return data;

  const known = LEGACY_CLASSES.filter((c) => data[c.name]);
  const extra = Object.keys(data)
    .filter((k) => !LEGACY_CLASSES.some((c) => c.name === k))
    .map((k) => ({ name: k, label: k, group: "senior" }));

  return {
    ...HEADER_DEFAULTS,
    classes: [...known, ...extra].map((c) => ({ ...c, tables: data[c.name]?.tables || [] })),
  };
}

// Cached per input object so React's useSyncExternalStore gets a stable value.
const cache = new WeakMap();

export function normalizeBooklist(data) {
  if (!data || typeof data !== "object") return convert(data);
  if (!cache.has(data)) cache.set(data, convert(data));
  return cache.get(data);
}
