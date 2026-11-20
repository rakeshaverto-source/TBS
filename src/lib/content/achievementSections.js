// Templates for the sections an admin can add to the Achievements page.
// Each has a `layout` the page knows how to draw; the fields are filled in the admin.

export const SECTION_LAYOUTS = [
  {
    value: "cards",
    label: "Photo cards",
    hint: "Student photo, name and score (like the CBSE toppers)",
    template: {
      layout: "cards",
      background: "light",
      heading: "New Section",
      text: "",
      items: [{ name: "", score: "", subtitle: "", photo: "" }],
    },
  },
  {
    value: "list",
    label: "Achievement list",
    hint: "A list of medals / points under each student (like the sports achievers)",
    template: {
      layout: "list",
      background: "dark",
      heading: "New Section",
      text: "",
      items: [{ name: "", points: [""] }],
    },
  },
  {
    value: "highlight",
    label: "Highlight",
    hint: "A large photo with name, title, text and points (like the sports star)",
    template: {
      layout: "highlight",
      background: "white",
      heading: "New Section",
      text: "",
      items: [{ name: "", title: "", photo: "", description: "", points: [""] }],
    },
  },
];

export const SECTION_BACKGROUNDS = [
  { value: "white", label: "White" },
  { value: "light", label: "Light grey" },
  { value: "dark", label: "Dark blue" },
];
