export type StoryId = "hair" | "transit" | "clothes" | "lights" | "standby" | "bottle" | "cooling" | "cooking";

/** One caption, in seconds from the start of the story. */
export type Caption = { start: number; end: number; text: string };

export type Story = {
  id: StoryId;
  title: string;
  summary: string;
  /** Length in seconds, shared by the video and both voice recordings. */
  duration: number;
  captions: Caption[];
};

export const storyVideo = (id: StoryId) => `/videos/stories/${id}.mp4`;
export const storyPoster = (id: StoryId) => `/videos/stories/${id}.jpg`;
export const storyAudio = (id: StoryId, voice: "female" | "male") =>
  `/audio/stories/${voice}/${id}.mp3`;

// Both recordings start each line at the same moment, so one set of
// timings fits either voice. Changing a line means re-recording it.
export const STORIES: Story[] = [
  {
    id: "hair",
    title: "Dry hair in sunlight",
    summary: "Trade the noisy morning rush for a calmer start.",
    duration: 30.25,
    captions: [
      { start: 0.5, end: 3.77, text: "It's a busy morning, and you're already running late." },
      { start: 3.77, end: 6.69, text: "So you reach for the hair dryer once again." },
      { start: 7.7, end: 11.18, text: "That blast of hot air takes a lot of electricity." },
      { start: 11.18, end: 15.24, text: "Day after day, the heat can also be harsh on your hair." },
      { start: 15.7, end: 18.67, text: "Tomorrow, give yourself a few extra minutes." },
      { start: 18.67, end: 22.29, text: "Comb your hair gently and let it dry on its own." },
      { start: 22.95, end: 26.02, text: "Step outside into the sunshine and the breeze." },
      { start: 26.02, end: 29.84, text: "Your morning feels calmer, and the day starts gently." },
    ],
  },
  {
    id: "transit",
    title: "Take public transport",
    summary: "Leave the car keys behind and share the ride.",
    duration: 30.75,
    captions: [
      { start: 0.5, end: 3.53, text: "Another workday begins behind the steering wheel." },
      { start: 3.53, end: 7.15, text: "You drive alone, with empty seats all around you." },
      { start: 7.7, end: 11.57, text: "Every car carrying just one person burns more fuel." },
      { start: 11.57, end: 15.2, text: "Together, they fill the streets with traffic and fumes." },
      { start: 15.7, end: 18.31, text: "This week, try leaving your car at home." },
      { start: 18.31, end: 21.5, text: "Walk to the stop and catch the bus instead." },
      { start: 22.95, end: 26.05, text: "Sharing the ride means fewer cars on the road." },
      { start: 26.05, end: 30.32, text: "You can rest, read, or simply watch the city go by." },
    ],
  },
  {
    id: "clothes",
    title: "Dry clothes in sunlight",
    summary: "Let the sun and wind finish the laundry.",
    duration: 30.5,
    captions: [
      { start: 0.5, end: 3.7, text: "It's laundry day, and the basket is full again." },
      { start: 3.7, end: 7.53, text: "Without thinking, you load everything into the machine." },
      { start: 7.95, end: 11.17, text: "A tumble dryer is a power-hungry appliance." },
      { start: 11.17, end: 15.11, text: "All that spinning heat shows up on your electricity bill." },
      { start: 15.45, end: 18.46, text: "On a clear day, carry the wet clothes outside." },
      { start: 18.46, end: 21.72, text: "Hang them on a line where the air can move through." },
      { start: 22.7, end: 26.04, text: "Sunshine and a light breeze do the work for free." },
      { start: 26.04, end: 30.03, text: "Your clothes smell fresh, and the fabric lasts longer." },
    ],
  },
  {
    id: "lights",
    title: "Switch lights off",
    summary: "Brighten your home with daylight first.",
    duration: 29.25,
    captions: [
      { start: 0.5, end: 3.23, text: "You walk out of the room in the middle of the day." },
      { start: 3.23, end: 6.07, text: "Behind you, the lights are still shining." },
      { start: 7.7, end: 10.31, text: "Nobody is there to use that light." },
      { start: 10.31, end: 14.31, text: "Yet every bulb keeps drawing power, hour after hour." },
      { start: 14.95, end: 17.86, text: "Make it a habit to switch off as you leave." },
      { start: 17.86, end: 21.39, text: "Then open the curtains and let the daylight in." },
      { start: 22.2, end: 25.22, text: "Find a spot by the window to read or work." },
      { start: 25.22, end: 28.7, text: "Natural light fills the room and costs you nothing." },
    ],
  },
  {
    id: "standby",
    title: "Switch off at the plug",
    summary: "Put your devices fully to rest at night.",
    duration: 30.25,
    captions: [
      { start: 0.5, end: 4.25, text: "The evening is over, so you press the button on the remote." },
      { start: 4.25, end: 7.66, text: "The screen goes dark, and you head off to bed." },
      { start: 7.95, end: 11.68, text: "But many devices on standby still sip a little power." },
      { start: 11.68, end: 15.41, text: "Across a whole home, that hidden drain adds up." },
      { start: 15.7, end: 19.09, text: "Before you go to sleep, unplug what you don't need." },
      { start: 19.09, end: 23.08, text: "Or switch it off at the socket. It only takes a moment." },
      { start: 23.45, end: 26.3, text: "Now your devices can rest while you do." },
      { start: 26.3, end: 29.72, text: "You wake up knowing nothing was wasted overnight." },
    ],
  },
  {
    id: "bottle",
    title: "Carry a refill bottle",
    summary: "One bottle you keep can replace many you throw away.",
    duration: 30.5,
    captions: [
      { start: 0.5, end: 3.06, text: "You're out for the day and feeling thirsty." },
      { start: 3.06, end: 6.48, text: "So you grab another plastic bottle of water." },
      { start: 7.7, end: 10.61, text: "A few minutes later, that bottle is empty." },
      { start: 10.61, end: 14.96, text: "Too many of them end up as litter on our streets and beaches." },
      { start: 15.45, end: 18.47, text: "Next time, pack a bottle you can use again." },
      { start: 18.47, end: 21.82, text: "Fill it up at home or at a water dispenser." },
      { start: 22.7, end: 26.51, text: "One good bottle can replace hundreds of plastic ones." },
      { start: 26.51, end: 29.96, text: "You stay refreshed and leave less waste behind." },
    ],
  },
  {
    id: "cooling",
    title: "Use fan and shade",
    summary: "Stay comfortable with gentler ways to cool down.",
    duration: 30.75,
    captions: [
      { start: 0.5, end: 2.99, text: "It's a scorching afternoon in the city." },
      { start: 2.99, end: 6.16, text: "All you want is to get home and cool down." },
      { start: 7.7, end: 11.62, text: "An air conditioner on full puts a heavy load on the grid." },
      { start: 11.62, end: 15.46, text: "It pushes more heat outside and raises your bill." },
      { start: 15.95, end: 19.05, text: "On milder days, start with a ceiling fan." },
      { start: 19.05, end: 22.4, text: "Keep the curtains drawn against the strongest sun." },
      { start: 23.2, end: 26.42, text: "When the evening cools, open the windows wide." },
      { start: 26.42, end: 30.16, text: "Fresh air drifts in, and the whole house can breathe." },
    ],
  },
  {
    id: "cooking",
    title: "Cover the pot while cooking",
    summary: "A lid keeps the heat where your food needs it.",
    duration: 29.5,
    captions: [
      { start: 0.5, end: 4.46, text: "Dinner is on the stove, and the water is starting to boil." },
      { start: 4.46, end: 7.41, text: "In the rush, you leave the pot uncovered." },
      { start: 7.7, end: 10.75, text: "Clouds of steam rise and carry the heat away." },
      { start: 10.75, end: 13.75, text: "The burner has to keep going for longer." },
      { start: 14.95, end: 18.05, text: "Put a lid on the pot to hold that heat inside." },
      { start: 18.05, end: 21.21, text: "When the water is bubbling, lower the flame." },
      { start: 22.2, end: 25.32, text: "Your meal is ready sooner and needs less fuel." },
      { start: 25.32, end: 28.91, text: "Now everyone can sit down and enjoy it together." },
    ],
  },
];

export function getStory(id: StoryId): Story {
  return STORIES.find((story) => story.id === id)!;
}

export function isStoryId(value: string): value is StoryId {
  return STORIES.some((story) => story.id === value);
}

export function storySharePath(id: StoryId) {
  return `/#story-${id}`;
}

export type StoryViewCounts = Record<StoryId, number>;

export function emptyStoryViews(): StoryViewCounts {
  return Object.fromEntries(STORIES.map((story) => [story.id, 0])) as StoryViewCounts;
}
