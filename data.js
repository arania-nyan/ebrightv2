// Animal data for Wild World.
// `fact` is the short teaser shown on the card; `facts` are the deeper ones in the modal.
const ANIMALS = [
  {
    name: "African Elephant", emoji: "🐘", group: "Mammals", wiki: "African bush elephant",
    sci: "Loxodonta africana",
    habitat: "Savannas & forests", diet: "Plants", lifespan: "60–70 years", size: "Up to 4 m tall",
    fact: "The largest land animal — and it can't jump!",
    facts: [
      "An elephant's trunk has about 40,000 muscles — more than the entire human body.",
      "They can hear each other's low rumbles from kilometres away.",
      "Elephants greet friends, mourn their dead, and recognise themselves in mirrors."
    ]
  },
  {
    name: "Blue Whale", emoji: "🐋", group: "Sea Life", wiki: "Blue whale",
    sci: "Balaenoptera musculus",
    habitat: "Oceans worldwide", diet: "Tiny krill", lifespan: "80–90 years", size: "Up to 30 m long",
    fact: "The biggest animal that has ever lived on Earth.",
    facts: [
      "Its heart is the size of a small car and you could swim through its arteries.",
      "A baby blue whale gains around 90 kg every single day while nursing.",
      "Their calls are louder than a jet engine and travel across oceans."
    ]
  },
  {
    name: "Cheetah", emoji: "🐆", group: "Mammals", wiki: "Cheetah",
    sci: "Acinonyx jubatus",
    habitat: "African grasslands", diet: "Meat", lifespan: "10–12 years", size: "1.1–1.5 m long",
    fact: "The fastest land animal — 0 to 100 km/h in 3 seconds.",
    facts: [
      "Cheetahs can run up to 120 km/h, but only for about 20–30 seconds.",
      "Their tail works like a rudder, helping them steer at high speed.",
      "Unlike most big cats, cheetahs can't fully retract their claws — for extra grip."
    ]
  },
  {
    name: "Emperor Penguin", emoji: "🐧", group: "Birds", wiki: "Emperor penguin",
    sci: "Aptenodytes forsteri",
    habitat: "Antarctica", diet: "Fish & squid", lifespan: "15–20 years", size: "~1.2 m tall",
    fact: "Dads balance the egg on their feet through -60°C winters.",
    facts: [
      "Fathers go without food for around two months while keeping the egg warm.",
      "They huddle in huge groups and take turns standing in the cold outer ring.",
      "Emperor penguins can dive deeper than 500 m — deeper than any other bird."
    ]
  },
  {
    name: "Octopus", emoji: "🐙", group: "Sea Life", wiki: "Common octopus",
    sci: "Octopus vulgaris",
    habitat: "Oceans & reefs", diet: "Crabs & shellfish", lifespan: "1–3 years", size: "Varies widely",
    fact: "It has three hearts and blue blood!",
    facts: [
      "An octopus has nine brains — one central and one in each arm.",
      "They can change colour and texture in a heartbeat to vanish into the background.",
      "Octopuses are master escape artists and can squeeze through any gap bigger than their beak."
    ]
  },
  {
    name: "Monarch Butterfly", emoji: "🦋", group: "Insects", wiki: "Monarch butterfly",
    sci: "Danaus plexippus",
    habitat: "North & Central America", diet: "Flower nectar", lifespan: "2–6 weeks*", size: "~10 cm wingspan",
    fact: "It migrates up to 4,000 km — without ever being taught the way.",
    facts: [
      "It takes several generations to complete the round-trip migration each year.",
      "They taste with their feet to find the right plants to lay eggs on.",
      "*The special 'super generation' that migrates can live up to 8 months."
    ]
  },
  {
    name: "Chameleon", emoji: "🦎", group: "Reptiles", wiki: "Chameleon",
    sci: "Chamaeleonidae",
    habitat: "Forests & deserts", diet: "Insects", lifespan: "5–10 years", size: "2.5–68 cm",
    fact: "Each eye moves on its own — it can look two ways at once.",
    facts: [
      "Their tongue can shoot out longer than their whole body to catch bugs.",
      "Chameleons change colour to show their mood and temperature, not just to hide.",
      "Some are tinier than your fingernail."
    ]
  },
  {
    name: "Red-Eyed Tree Frog", emoji: "🐸", group: "Amphibians", wiki: "Agalychnis callidryas",
    sci: "Agalychnis callidryas",
    habitat: "Rainforests", diet: "Insects", lifespan: "~5 years", size: "5–7 cm",
    fact: "Flashes its red eyes to startle predators and escape.",
    facts: [
      "Their bright colours are a trick called 'startle coloration'.",
      "Sticky toe pads let them grip leaves and climb almost anything.",
      "They sleep by day stuck under leaves, hiding their colours completely."
    ]
  },
  {
    name: "Giant Panda", emoji: "🐼", group: "Mammals", wiki: "Giant panda",
    sci: "Ailuropoda melanoleuca",
    habitat: "Chinese mountain forests", diet: "Bamboo", lifespan: "~20 years", size: "1.2–1.9 m long",
    fact: "Eats bamboo for up to 14 hours every day.",
    facts: [
      "A panda may munch through 12–38 kg of bamboo daily.",
      "Newborn pandas are pink, blind, and smaller than a stick of butter.",
      "They have a special 'thumb' — a wrist bone — for gripping bamboo."
    ]
  },
  {
    name: "Bald Eagle", emoji: "🦅", group: "Birds", wiki: "Bald eagle",
    sci: "Haliaeetus leucocephalus",
    habitat: "Near lakes & coasts", diet: "Fish", lifespan: "20–30 years", size: "~2 m wingspan",
    fact: "Spots a fish from 3 km away with telescope-sharp eyes.",
    facts: [
      "Eagle eyesight is about 4–8 times sharper than a human's.",
      "Their nests can weigh a tonne and be used for many years.",
      "They can fly up to 160 km/h when diving for prey."
    ]
  },
  {
    name: "Sea Otter", emoji: "🦦", group: "Mammals", wiki: "Sea otter",
    sci: "Enhydra lutris",
    habitat: "North Pacific coasts", diet: "Shellfish & urchins", lifespan: "10–20 years", size: "1–1.5 m long",
    fact: "Holds hands while sleeping so they don't drift apart.",
    facts: [
      "They wrap themselves in seaweed to anchor in place while they rest.",
      "Otters use rocks as tools to crack open shells — and keep a favourite rock in a pouch.",
      "Their fur is the densest of any animal: up to a million hairs per square inch."
    ]
  },
  {
    name: "Honey Bee", emoji: "🐝", group: "Insects", wiki: "Western honey bee",
    sci: "Apis mellifera",
    habitat: "Worldwide", diet: "Nectar & pollen", lifespan: "Weeks to years", size: "~1.5 cm",
    fact: "Dances to tell friends exactly where flowers are.",
    facts: [
      "The 'waggle dance' encodes the direction and distance of food.",
      "One bee makes only about 1/12 of a teaspoon of honey in its whole life.",
      "Bees pollinate roughly a third of the food we eat."
    ]
  },
  {
    name: "Komodo Dragon", emoji: "🐉", group: "Reptiles", wiki: "Komodo dragon",
    sci: "Varanus komodoensis",
    habitat: "Indonesian islands", diet: "Meat", lifespan: "~30 years", size: "Up to 3 m long",
    fact: "The largest lizard on Earth — and a venomous bite.",
    facts: [
      "They can smell prey from up to 9 km away using their forked tongue.",
      "A Komodo dragon can eat 80% of its body weight in one meal.",
      "They can run in short bursts up to 20 km/h."
    ]
  },
  {
    name: "Axolotl", emoji: "🦎", group: "Amphibians", wiki: "Axolotl",
    sci: "Ambystoma mexicanum",
    habitat: "Lakes near Mexico City", diet: "Worms & small fish", lifespan: "10–15 years", size: "15–30 cm",
    fact: "Can regrow legs, tail — even parts of its heart and brain.",
    facts: [
      "Axolotls stay in their 'baby' form their whole lives, keeping their feathery gills.",
      "They are critically endangered in the wild.",
      "Scientists study them to learn how healing and regrowth work."
    ]
  },
  {
    name: "Great White Shark", emoji: "🦈", group: "Sea Life", wiki: "Great white shark",
    sci: "Carcharodon carcharias",
    habitat: "Cool coastal oceans", diet: "Seals & fish", lifespan: "~70 years", size: "Up to 6 m long",
    fact: "Senses a single drop of blood in 100 litres of water.",
    facts: [
      "They can detect tiny electric fields made by other animals' muscles.",
      "Sharks have existed longer than trees — over 400 million years.",
      "They never run out of teeth, growing thousands over a lifetime."
    ]
  },
  {
    name: "Sloth", emoji: "🦥", group: "Mammals", wiki: "Sloth",
    sci: "Folivora",
    habitat: "Central & South American rainforests", diet: "Leaves", lifespan: "20–30 years", size: "60–80 cm",
    fact: "So slow that algae grows on its fur like a tiny garden.",
    facts: [
      "A sloth can take a month to digest a single meal.",
      "They only come down to the ground about once a week.",
      "Sloths are surprisingly strong swimmers, three times faster in water than on land."
    ]
  },
  {
    name: "Arctic Fox", emoji: "🦊", group: "Mammals", wiki: "Arctic fox",
    sci: "Vulpes lagopus",
    habitat: "Arctic tundra", diet: "Small animals", lifespan: "3–6 years", size: "~50 cm body",
    fact: "Survives -50°C and changes coat colour with the seasons.",
    facts: [
      "Its fur turns white in winter and brown in summer for camouflage.",
      "They can hear prey moving beneath the snow and pounce through it.",
      "Furry foot pads act like built-in snow boots."
    ]
  },
  {
    name: "Hummingbird", emoji: "🐦", group: "Birds", wiki: "Hummingbird",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Anna%27s_hummingbird.jpg/960px-Anna%27s_hummingbird.jpg",
    sci: "Trochilidae",
    habitat: "The Americas", diet: "Nectar & insects", lifespan: "3–5 years", size: "5–13 cm",
    fact: "The only bird that can fly backwards.",
    facts: [
      "Their wings beat up to 80 times per second, making a humming sound.",
      "A hummingbird's heart can beat over 1,200 times a minute.",
      "They must eat almost constantly to fuel their super-fast bodies."
    ]
  }
];
