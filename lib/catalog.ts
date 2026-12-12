import photos from "./photos.json";

/*
 * ─────────────────────────────────────────────────────────────
 *  THE CATALOG. Edit this file to change what shows on the site.
 *
 *  • price: shown as "From $X". Starting prices confirmed by Mom (Oct 2026).
 *    Engraved business cards: $1.25 each (Nov 2026).
 *  • Photos live in /public/photos and are mapped in photos.json.
 *  • Categories: change labels/blurbs in CATEGORIES below.
 * ─────────────────────────────────────────────────────────────
 */

export type Photo = { src: string; thumb: string; w: number; h: number; cutout?: boolean };

export type CategoryId =
  | "puzzles"
  | "figurines"
  | "engraving"
  | "flags"
  | "kids"
  | "home-garden"
  | "holiday";

// dot: category color, pulled from the cat mascot's palette
export const CATEGORIES: { id: CategoryId; label: string; dot: string; blurb: string }[] = [
  { id: "puzzles", label: "Puzzles", dot: "#7f9a86", blurb: "Animal families and word puzzles, cut on the scroll saw." },
  { id: "figurines", dot: "#e0917c", label: "Figurines", blurb: "Small wooden figures of people and animals. Most can be personalized." },
  { id: "engraving", dot: "#2f4057", label: "Engraving & Glass", blurb: "Laser engraving on slate, wood, leather, drinkware and crystal." },
  { id: "flags", dot: "#b8453a", label: "Flags", blurb: "Wooden flags, torched and painted by hand." },
  { id: "kids", dot: "#d9a53c", label: "Kids & Toys", blurb: "Step stools, picnic tables, wagons and pull toys." },
  { id: "home-garden", dot: "#6f9ab5", label: "Home & Garden", blurb: "Planters, porch animals and outdoor pieces." },
  { id: "holiday", dot: "#7a5236", label: "Holiday", blurb: "Reindeer, ornaments and seasonal signs. If you need something by Christmas, ask early." },
];

export type Item = {
  id: keyof typeof photos;
  name: string;
  category: CategoryId;
  price: number; // "from $X"
  description: string;
  variants?: { id: string; label: string; price: number; height?: number; unit?: string }[];
  custom?: boolean; // shows a "Personalize it" note
  model?: string; // optional 3D model (.glb in /public/models), shows a "Spin in 3D" view
};

const ITEMS_RAW: Item[] = [
  // ── Puzzles
  { id: "animal-family", name: "Animal Family Puzzles", category: "puzzles", price: 20, custom: true, model: "/models/animal-family.glb",
    description: "A parent animal with its babies fitted inside. Elephants, bears, cats, bunnies, kangaroos and more. Tell me which animal you want." },
  { id: "name-puzzle", name: "Family Name Puzzle", category: "puzzles", price: 35, custom: true,
    description: "One animal for each person in the family, with names engraved, on a wooden stand." },
  { id: "word-puzzles", name: "Word Puzzles", category: "puzzles", price: 25, custom: true, model: "/models/word-puzzles.glb",
    description: "The animal's name is cut out as the puzzle: HIPPO, ELEPHANT, BUTTERFLY. Painted or plain wood." },
  { id: "owl-tree", name: "Owl & Tree Puzzle", category: "puzzles", price: 50, model: "/models/owl-tree.glb",
    description: "A tree puzzle with an owl on the branch. It stands up on its own, so it works as decoration too." },
  { id: "standing-puzzles", name: "Standing Scene Puzzles", category: "puzzles", price: 30, model: "/models/standing-puzzles.glb",
    description: "Puzzles that stand up once they're put together, like the giraffe scene and the T-rex." },
  { id: "bunny-families", name: "Bunny Families", category: "puzzles", price: 20,
    description: "Stacking bunnies in plain wood or pastel paint. $25 with engraving, and mini bunnies are $10. Popular around Easter." },
  { id: "animal-parade", name: "Animal Balancing Seesaw", category: "puzzles", price: 30, model: "/models/animal-parade.glb",
    description: "A wooden seesaw with animals to stack and balance: elephant, giraffe, bunny, turtle and a few others." },

  // ── Figurines
  { id: "parent-child", name: "Parent & Child", category: "figurines", price: 20, custom: true,
    description: "Two figures leaning in toward each other. People get these for Mother's Day, new parents and grandparents." },
  { id: "couple-heart", name: "Couple with Heart", category: "figurines", price: 20, custom: true,
    description: "Two figures holding a heart. Add your names or a date engraved on it for $25. Good for weddings and anniversaries." },
  { id: "flower-bearers", name: "Flower Bearers", category: "figurines", price: 20,
    description: "A figure holding a small bouquet. Order one, or a set for the whole family." },
  { id: "you-and-your-dog", name: "You & Your Dog", category: "figurines", price: 20, custom: true,
    description: "A person and their dog, face to face. I can shape the dog to look like your breed." },
  { id: "hobby-figures", name: "Hobby Figures", category: "figurines", price: 15, custom: true, model: "/models/hobby-figures.glb",
    description: "A figure doing their thing: reading, riding, playing guitar. Tell me the hobby." },
  { id: "figures-on-stands", name: "Phone Holders", category: "figurines", price: 25,
    description: "Wooden figures on a stand that holds your phone upright. Dancing, hugging or playing ball." },
  { id: "athlete-silhouette", name: "Athlete Silhouette", category: "figurines", price: 40, custom: true, model: "/models/athlete-silhouette.glb",
    description: "A painted silhouette of your player with their jersey number, on a stand. Nice for senior night." },
  { id: "deer-figurines", name: "Deer & Giraffe Figurines", category: "figurines", price: 20,
    description: "Tall standing deer and giraffes, stained or natural." },

  // ── Engraving & Glass
  { id: "cutting-boards", name: "Engraved Cutting Boards", category: "engraving", price: 30, custom: true,
    description: "Cutting boards engraved with a monogram, a family name or a saying. Small boards are $30, large are $55." },
  { id: "slate-signs", name: "Slate Signs & Memorials", category: "engraving", price: 30, custom: true, model: "/models/slate-signs.glb",
    description: "Garden signs, house signs and pet memorials engraved on slate." },
  { id: "coasters", name: "Slate Coaster Set", category: "engraving", price: 20, custom: true, model: "/models/coasters.glb",
    description: "A set of four slate coasters, or $6 each if you just want one or two. Monograms, pet portraits or a funny line." },
  { id: "wine-tumbler", name: "12 oz Insulated Wine Tumbler", category: "engraving", price: 16, custom: true,
    description: "A stemless, double-wall vacuum insulated stainless steel tumbler for wine, coffee, cocktails and other hot or cold drinks. Includes a lid, straw and straw brush. Shown with an engraved message; tell me what you'd like on yours." },
  { id: "whiskey-glass", name: "Engraved Whiskey Glasses", category: "engraving", price: 10, custom: true,
    description: "Round-bottom whiskey glasses engraved with a monogram. $10 each. Custom engravings are available; tell me what you'd like on yours.",
    variants: [{ id: "standard", label: "Standard · round bottom", price: 10 }] },
  { id: "flasks", name: "Stainless Steel Flasks", category: "engraving", price: 12, custom: true,
    description: "Stainless steel flasks that can be engraved. The large 8 oz flasks are wrapped in leatherette (light brown, dark brown or black) and come with a funnel, $15 each. The smaller 6 oz brushed steel flask has an attached funnel, $12 each. Engraving goes on the flask itself, not the box.",
    variants: [{ id: "light-brown", label: "Large 8 oz · Light Brown", price: 15 }, { id: "dark-brown", label: "Large 8 oz · Dark Brown", price: 15 }, { id: "black", label: "Large 8 oz · Black", price: 15 }, { id: "small", label: "Small 6 oz · Stainless", price: 12 }] },
  { id: "leather-journals", name: "Monogrammed Journals", category: "engraving", price: 25, custom: true, model: "/models/leather-journals.glb",
    description: "Lined journals with your initials engraved on the cover. They come in a gift box." },
  { id: "luggage-tags", name: "Engraved Luggage Tags", category: "engraving", price: 15, custom: true,
    description: "Green leather luggage tags engraved with initials, each in a foam-lined black gift box. $15 each." },
  { id: "crystal-keepsake", name: "3D Crystal Photo Keepsake", category: "engraving", price: 60, custom: true,
    description: "Your photo engraved inside a crystal block, set on a lit wooden base. Usually pets, babies or memorials." },
  { id: "pet-bowls", name: "Pet Bowl Stands", category: "engraving", price: 25, custom: true, model: "/models/pet-bowls.glb",
    description: "Raised wooden stands for your pet's food and water bowls, with their name engraved." },
  { id: "smores-caddy", name: "S'mores Caddy", category: "engraving", price: 40, custom: true, model: "/models/smores-caddy.glb",
    description: "A wooden tray with three slots for graham crackers, chocolate and marshmallows. Engraved with your family's name." },
  { id: "engraved-plaques", name: "Engraved Business Cards", category: "engraving", price: 1.25, custom: true, model: "/models/engraved-plaques.glb",
    description: "Business cards engraved with your name, logo and contact info. $1.25 per card." },
  { id: "pet-plaque", name: "Pet Silhouette Plaque", category: "engraving", price: 45, custom: true, model: "/models/pet-plaque.glb",
    description: "Your dog's silhouette on a wood panel with their name. For a memorial I can add names and years." },

  // ── Flags
  { id: "flag-classic", name: "Rustic American Flag", category: "flags", price: 125, model: "/models/flag-classic.glb",
    description: "A wooden American flag, torched and painted, in a wood frame. Tell me the size you need." },
  { id: "flag-thin-blue", name: "Fallen Police Officer Flag", category: "flags", price: 125, model: "/models/flag-thin-blue.glb",
    description: "Wooden flag with a blue stripe for fallen police officers and their families." },
  { id: "flag-thin-red", name: "Fallen Firefighter Flag", category: "flags", price: 125, model: "/models/flag-thin-red.glb",
    description: "Wooden flag with a red stripe for fallen firefighters and their families." },

  // ── Kids & Toys
  { id: "pull-ducks", name: "Pull-Along Duck Family", category: "kids", price: 45, model: "/models/pull-ducks.glb",
    description: "A wooden duck on wheels with a pull string. Mama duck and ducklings." },
  { id: "step-stools", name: "Step Stools", category: "kids", price: 45, model: "/models/step-stools.glb", custom: true,
    description: "One- or two-step stools for reaching the sink. Plain wood or painted." },
  { id: "picnic-table", name: "Kids' Picnic Table", category: "kids", price: 125, model: "/models/picnic-table.glb",
    description: "A kid-sized picnic table. Natural wood, or painted black, green or a color you pick." },
  { id: "wagon", name: "Personalized Wagon", category: "kids", price: 125, model: "/models/wagon.glb", custom: true,
    description: "A wooden wagon on wheels with a name on the seat back. It works as a toy box too." },
  { id: "kids-adirondack", name: "Kids' Adirondack Chair", category: "kids", price: 125, model: "/models/kids-adirondack.glb",
    description: "A small Adirondack chair for a kid, painted the color you pick." },
  { id: "toolbox", name: "Wooden Toolbox with Drawer", category: "kids", price: 50, model: "/models/toolbox.glb",
    description: "A wooden tote with a handle and a drawer, for small tools or craft supplies." },

  // ── Home & Garden
  { id: "lantern-planter", name: "Lantern Post Planter", category: "home-garden", price: 40, model: "/models/lantern-planter.glb",
    description: "A planter box with a post and a hanging lantern. Nice on a deck at night." },
  { id: "planter-box", name: "Umbrella Planters", category: "home-garden", price: 110, model: "/models/planter-box.glb",
    description: "Cedar planter boxes with a built-in umbrella pole slot, for patio tables and outdoor spaces." },
  { id: "porch-pals", name: "Porch Pals", category: "home-garden", price: 50,
    description: "Big painted animals for the front step: dachshund, frog, bear, lab, pig. Some have room for a plant." },
  { id: "pet-sitters", name: "Pet Shelf Sitters", category: "home-garden", price: 20, custom: true,
    description: "Wooden cat and dog cutouts that sit on a shelf edge or the floor. $35 to paint one to match your pet." },
  { id: "bench-restore", name: "Bench Restoration", category: "home-garden", price: 125,
    description: "Have an old cast-iron bench with rotted slats? I'll replace the wood and refinish it." },

  // ── Holiday
  { id: "turkeys", name: "Wooden Turkeys", category: "holiday", price: 10, custom: true, model: "/models/turkeys.glb",
    description: "Standing wooden turkeys for your Thanksgiving table or fall display. $10 each, or $15 each with a name laser engraved.",
    variants: [{ id: "plain", label: "Plain", price: 10 }, { id: "engraved", label: "Laser-engraved name", price: 15 }] },
  { id: "angels", name: "Wooden Angels", category: "holiday", price: 15, model: "/models/angels.glb",
    description: "White wooden angels finished with a raffia bow. Choose a small, medium or large angel, or mix sizes for a seasonal display. Sold individually, or get all three sizes together as a bundle for $50.",
    variants: [{ id: "small", label: "Small · approx. 6″", price: 15, height: 6 }, { id: "medium", label: "Medium · approx. 15½″", price: 18, height: 15.5 }, { id: "large", label: "Large · approx. 18¾″", price: 23, height: 18.75 }, { id: "set", label: "All three angels (small, medium and large)", price: 50, unit: "for the set" }] },
  { id: "wooden-reindeer", name: "Painted Wooden Reindeer", category: "holiday", price: 15,
    description: "A standing wooden reindeer with a hand-painted face and a red nose. Stands approximately 6 inches tall." },
  { id: "ornamental-reindeer", name: "Ornamental Reindeer", category: "holiday", price: 25,
    description: "A resting reindeer cut on the scroll saw with swirling openwork through the body, with a cherry finish. Approximately 9 inches tall and 8 inches long." },
  { id: "grinch-holder", name: "Grinch Ornament Holder", category: "holiday", price: 25,
    description: "Hand-painted wooden holder, about 8½\" tall, with a hanging Grinch face ornament." },
  { id: "tree-ornament-holder", name: "Curly Tree Ornament Holder", category: "holiday", price: 15, custom: true,
    description: "A whimsical curled tree on a white base, about 6\" tall, with a hanging red ball ornament. $15 each. The matte-finish ornament can be engraved with a name." },
  { id: "reindeer-family", name: "Personalized Reindeer", category: "holiday", price: 20, custom: true,
    description: "One reindeer for each person, with their name engraved and a plaid bow." },
  { id: "name-ornaments", name: "Name Ornaments", category: "holiday", price: 15, custom: true,
    description: "Wooden ornaments with a name and a small figure. Good for gift tags or a baby's first Christmas." },
  { id: "family-name-ornament", name: "Family Name Ornament", category: "holiday", price: 13, custom: true,
    description: "A cut-out wooden ornament with an angel on top, your family's names stacked in bold letters, and the year. $13 with up to 4 names, plus $1 for each additional name. Choose White, Red, Yellow, Green or Black. Comes with a raffia hanger. Add the names in the personalization box.",
    variants: [{ id: "white", label: "White", price: 13 }, { id: "red", label: "Red", price: 13 }, { id: "yellow", label: "Yellow", price: 13 }, { id: "green", label: "Green", price: 13 }, { id: "black", label: "Black", price: 13 }] },
  { id: "glass-ornament", name: "Engraved Glass Ornament", category: "holiday", price: 12, custom: true,
    description: "A round faceted glass ornament laser-engraved with your logo, name or design. Shown with the Hawthorne Volunteer Ambulance Corps logo. About 3.1 inches (8 cm) across and 0.19 inch (5 mm) thick. $12 each." },
  { id: "hpd-glass-ornament", name: "HPD Glass Ornament", category: "holiday", price: 12,
    description: "A round faceted glass ornament laser-engraved with the Hawthorne Police Department badge. About 3.1 inches (8 cm) across and 0.19 inch (5 mm) thick, with a twine hanger. $12 each." },
  { id: "fire-co-5-glass-ornament", name: "Fire Company #5 Glass Ornament", category: "holiday", price: 12,
    description: "A round faceted glass ornament laser-engraved with the Hawthorne Fire Company #5 Rescue Company emblem. About 3.1 inches (8 cm) across and 0.19 inch (5 mm) thick, with a twine hanger. $12 each." },
  { id: "nativity", name: "Nativity Yard Display", category: "holiday", price: 125,
    description: "A large white nativity cutout for the yard or a church." },
  { id: "reindeer-holder", name: "Reindeer Card Holder", category: "holiday", price: 45,
    description: "A standing wooden reindeer that holds holiday cards or mail." },
  { id: "gnome-sign", name: "Seasonal Gnome Sign", category: "holiday", price: 30,
    description: "A gnome holding a sign. I can change the message for any holiday." },
  { id: "holiday-candle", name: "Holiday Candle Lantern", category: "holiday", price: 25,
    description: "A wooden lantern with a battery candle inside, greenery at the base and a plaid bow on the wire handle. Set it on a mantel or hang it up. Batteries needed." },
  { id: "snowman-lantern", name: "Snowman Lantern", category: "holiday", price: 25,
    description: "A wooden snowman lantern with a black top hat, buffalo-plaid ribbon and a carrot nose. Comes with a battery-operated tealight in a glass holder." },
  { id: "christmas-cutting-board", name: "Christmas Snowman Cutting Board", category: "holiday", price: 22,
    description: "A wood cutting board with a handle, laser-engraved with a snowman, lantern and snowy pine trees. 15.7 x 7.8 inches. Use it to serve charcuterie, cheese, bread, fruit or vegetables." },
  { id: "slate-cheese-board", name: "Slate Cheese Board", category: "holiday", price: 22,
    description: "A natural black slate serving board, laser-engraved with a snowy barn, silo and horse-drawn sleigh. 12 x 8 inches. Great for cheese, charcuterie, fruit and appetizers at parties." },
];

export const ITEMS = ITEMS_RAW.map((it) => ({
  ...it,
  photos: (photos as Record<string, Photo[]>)[it.id],
}));

export type CatalogItem = (typeof ITEMS)[number];

export const MAKER_PHOTO = (photos as Record<string, Photo[]>)["_maker"][0];

export const INSTAGRAM = "https://www.instagram.com/mulveys_woodworkingcreations/";
export const INSTAGRAM_HANDLE = "@mulveys_woodworkingcreations";

// Downloadable PDF catalog (lives in /public/catalog)
export const CATALOG_PDF = "/catalog/Mulveys-Woodworking-Fall-2026-Catalog.pdf";
export const CATALOG_LABEL = "Fall 2026 Catalog";

export const CONTACT_EMAIL = "hi@mulveyswoodworking.com";

// Get a free key at https://web3forms.com (enter the email above; the key gets emailed there).
// Until a key is set, the form falls back to opening the visitor's email app.
export const WEB3FORMS_KEY = "";

// Optional: a small server endpoint that files each checkout as a page in the Notion "Orders"
// database (keeps the Notion token off this public site). Leave empty until it's deployed.
export const ORDER_ENDPOINT = "https://mww-orders.tyler-mulvey10.workers.dev";

// Format a dollar amount: whole numbers stay as-is ("15"), others get cents ("1.25").
export const money = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

export function getCartItem(id: string, variant?: string) {
  const item = ITEMS.find((i) => i.id === id);
  if (!item) return undefined;
  const option = item.variants?.find((v) => v.id === variant) ?? item.variants?.[0];
  return option
    ? { ...item, name: `${item.name} — ${option.label}`, price: option.price, unit: option.unit }
    : { ...item, unit: undefined as string | undefined };
}
