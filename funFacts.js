const randomFacts = [
  "Honey never spoils — archaeologists found edible honey in ancient Egyptian tombs.",
  "Octopuses have three hearts and blue blood.",
  "Bananas are berries, but strawberries aren’t.",
  "A group of flamingos is called a flamboyance.",
  "Sharks existed before trees.",
  "Some cats are allergic to humans.",
  "The Eiffel Tower can grow over 6 inches taller during summer due to heat expansion.",
  "There are more stars in the universe than grains of sand on Earth.",
  "Wombat poop is cube-shaped to prevent it from rolling away.",
  "Your brain uses about 20% of your body’s oxygen and calories.",
  "The inventor of the Pringles can was buried in one.",
  "Sea otters hold hands while sleeping to avoid drifting apart.",
  "The shortest war in history lasted just 38 minutes (Anglo-Zanzibar War, 1896).",
  "Butterflies taste with their feet.",
  "A day on Venus is longer than a year on Venus.",
  "Sloths can hold their breath longer than dolphins can.",
  "There’s enough DNA in the human body to stretch from the Sun to Pluto and back — 17 times.",
  "Pineapples take about two years to grow.",
  "Cows have best friends and get stressed when separated.",
  "Avocados are toxic to most animals, including horses, birds, and cats."
];


export function getRandomFact(){
    const randomIndex = Math.floor(Math.random()*randomFacts.length);
    const fact = randomFacts[randomIndex];
    return fact;
}