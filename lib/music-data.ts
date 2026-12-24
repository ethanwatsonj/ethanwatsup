export type Track = {
  title: string;
  src: string;
  /** Length in seconds, shown before the audio has loaded. */
  duration: number;
  /** Average loudness from 0 to 100, evenly spaced across the beat. One bar each. */
  levels: readonly number[];
};

/**
 * Ethan's picks from soundcloud.com/vante-beats: the most played public beats,
 * most played first, then Ogthamane.
 */
export const tracks: readonly Track[] = [
  {
    title: "French Fries",
    src: "/lab/music/french-fries.mp3",
    duration: 151,
    levels: [
      26, 32, 26, 36, 28, 30, 44, 80, 100, 73, 87, 89, 83, 72, 77, 96,
      81, 81, 91, 78, 25, 26, 31, 32, 28, 30, 24, 78, 88, 81, 90, 79,
      91, 58, 81, 94, 79, 88, 86, 83, 71, 76, 86, 80, 88, 77, 88, 76,
    ],
  },
  {
    title: "Destination",
    src: "/lab/music/destination.mp3",
    duration: 112,
    levels: [
      12, 13, 41, 49, 40, 43, 46, 50, 44, 46, 45, 43, 56, 40, 43, 49,
      43, 47, 42, 40, 47, 57, 48, 51, 49, 71, 82, 97, 87, 97, 86, 88,
      100, 87, 85, 84, 99, 84, 92, 79, 86, 99, 78, 66, 36, 33, 2, 0,
    ],
  },
  {
    title: "City Dreamin",
    src: "/lab/music/city-dreamin.mp3",
    duration: 174,
    levels: [
      23, 24, 40, 46, 48, 50, 43, 49, 55, 54, 52, 53, 62, 93, 95, 100,
      85, 99, 68, 59, 63, 61, 64, 56, 32, 37, 37, 41, 56, 58, 67, 82,
      82, 79, 69, 71, 72, 66, 67, 71, 67, 54, 44, 48, 41, 31, 9, 0,
    ],
  },
  {
    title: "Beat195",
    src: "/lab/music/beat195.mp3",
    duration: 131,
    levels: [
      19, 26, 27, 23, 46, 92, 83, 98, 95, 93, 23, 28, 26, 27, 30, 24,
      29, 25, 27, 62, 90, 90, 100, 84, 88, 23, 30, 22, 28, 29, 24, 31,
      23, 27, 61, 100, 94, 97, 83, 75, 26, 37, 36, 34, 36, 19, 17, 0,
    ],
  },
  {
    title: "Beat178",
    src: "/lab/music/beat178.mp3",
    duration: 98,
    levels: [
      40, 25, 26, 40, 33, 25, 28, 85, 66, 81, 93, 62, 79, 81, 88, 52,
      80, 100, 77, 78, 80, 82, 49, 73, 84, 79, 72, 73, 80, 57, 76, 81,
      93, 53, 82, 100, 62, 78, 80, 85, 55, 80, 89, 10, 2, 0, 0, 0,
    ],
  },
  {
    title: "Portrait",
    src: "/lab/music/portrait.mp3",
    duration: 177,
    levels: [
      56, 60, 48, 53, 44, 54, 41, 34, 39, 69, 37, 38, 72, 77, 70, 68,
      67, 33, 71, 96, 100, 97, 77, 37, 51, 53, 43, 36, 27, 30, 40, 47,
      49, 59, 48, 44, 41, 25, 25, 53, 50, 33, 32, 50, 35, 22, 17, 0,
    ],
  },
  {
    title: "roco",
    src: "/lab/music/roco.mp3",
    duration: 223,
    levels: [
      39, 37, 35, 38, 40, 52, 89, 97, 89, 58, 56, 73, 78, 86, 75, 38,
      55, 60, 59, 90, 95, 90, 69, 76, 87, 40, 43, 66, 64, 61, 58, 56,
      67, 73, 68, 89, 100, 93, 92, 87, 81, 83, 91, 89, 69, 29, 25, 19,
    ],
  },
  {
    title: "Beat473",
    src: "/lab/music/beat473.mp3",
    duration: 71,
    levels: [
      59, 58, 81, 61, 81, 46, 70, 57, 84, 49, 41, 41, 49, 55, 60, 60,
      55, 53, 46, 54, 64, 57, 52, 49, 57, 65, 61, 92, 77, 83, 86, 89,
      73, 74, 91, 80, 100, 54, 31, 17, 36, 39, 35, 20, 26, 29, 30, 27,
    ],
  },
  {
    title: "Separate Lofi",
    src: "/lab/music/separate-lofi.mp3",
    duration: 177,
    levels: [
      3, 3, 4, 4, 5, 3, 4, 3, 4, 4, 8, 7, 8, 9, 8, 30,
      68, 69, 67, 69, 70, 68, 70, 69, 70, 70, 56, 70, 70, 68, 70, 78,
      97, 97, 94, 96, 89, 9, 10, 11, 11, 76, 96, 100, 98, 98, 100, 60,
    ],
  },
  {
    title: "Ogthamane",
    src: "/lab/music/ogthamane.mp3",
    duration: 146,
    levels: [
      80, 93, 85, 87, 83, 60, 52, 46, 60, 76, 94, 94, 90, 96, 61, 59,
      51, 55, 46, 47, 60, 47, 59, 51, 94, 94, 87, 100, 74, 54, 52, 45,
      59, 51, 54, 51, 45, 60, 50, 58, 51, 56, 52, 84, 100, 90, 92, 92,
    ],
  },
];
