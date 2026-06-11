export interface Movie {
  id: string;
  title: string;
  poster: string;
  certification: string;
  duration: string;
  language: string;
  releaseDate: string;
}

export const movies: Movie[] = [
  {
    id: "01",
    title: "Spider-Man: Brand New Day",
    certification: "13+",
    duration: "2h 56m",
    language: "English",
    poster:
      "https://posterspy.com/wp-content/uploads/2025/04/SPIDER-MAN-BRAND-NEW-DAY.jpg",
    releaseDate: new Date(2026, 6, 31).toISOString(),
  },
  {
    id: "02",
    title: "Spider-Man: Brand New Day",
    certification: "13+",
    duration: "2h 56m",
    language: "English",
    poster:
      "https://posterspy.com/wp-content/uploads/2025/04/SPIDER-MAN-BRAND-NEW-DAY.jpg",
    releaseDate: new Date(2026, 6, 31).toISOString(),
  },
  {
    id: "03",
    title: "Spider-Man: Brand New Day",
    certification: "13+",
    duration: "2h 56m",
    language: "English",
    poster:
      "https://posterspy.com/wp-content/uploads/2025/04/SPIDER-MAN-BRAND-NEW-DAY.jpg",
    releaseDate: new Date(2026, 6, 31).toISOString(),
  },
];

type ScreenFormat = "Dolby Atmos" | "IMAX" | "ScreenX" | "2D" | "4DX";

export interface Show {
  id: string;
  time: string;
  screen: Screen;
}

export interface Screen {
  name: string;
  id: string;
  format: ScreenFormat;
  layout: SeatLayout;
}

export interface Seat {
  id: string;
  number: string;
  type: "normal" | "gap" | "handicapped";
  isBooked: boolean;
}

export interface SeatRow {
  row: string;
  seats: Seat[];
}

export interface RowGroup {
  id: string;
  name: string;
  price: number;
  rows: SeatRow[];
}

export interface SeatLayout {
  id: string;
  totalCapacity: number;
  rowGroups: RowGroup[];
}

export interface Cinema {
  id: string;
  name: string;
  location: string;
  distance: string;
  cancellable: boolean;
  features: ScreenFormat[];
  shows: Show[];
}

const rowLabels = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
];

function generateLayout(
  id: string,
  rowCount: number,
  colCount: number,
): SeatLayout {
  const groupSize = Math.ceil(rowCount / 3);
  const groups: RowGroup[] = [
    { id: `${id}_front`, name: "BASIC", price: 200, rows: [] },
    { id: `${id}_middle`, name: "PREMIER", price: 350, rows: [] },
    { id: `${id}_rear`, name: "RECLINER", price: 500, rows: [] },
  ];

  const effectiveCols = colCount - 2;
  const leftSize = Math.max(2, Math.floor(effectiveCols * 0.25));
  const centerSize = effectiveCols - 2 * leftSize;
  const rightSize = leftSize;

  const colLayout: ("seat" | "aisle")[] = [];
  for (let i = 0; i < leftSize; i++) colLayout.push("seat");
  colLayout.push("aisle");
  for (let i = 0; i < centerSize; i++) colLayout.push("seat");
  colLayout.push("aisle");
  for (let i = 0; i < rightSize; i++) colLayout.push("seat");

  while (colLayout.length < colCount) {
    colLayout.splice(leftSize + 1, 0, "seat");
  }

  let totalCapacity = 0;

  for (let r = 0; r < rowCount; r++) {
    const label = rowLabels[r];
    const groupIndex = Math.min(Math.floor(r / groupSize), 2);
    const seats: Seat[] = [];

    for (let c = 0, n = 1; c < colLayout.length; c++) {
      const colNum = c + 1;

      if (colLayout[c] === "aisle") {
        seats.push({
          id: `${label}${colNum}`,
          number: `${0}`,
          type: "gap",
          isBooked: false,
        });
        continue;
      }

      const isHandicapped = r === rowCount - 1 && colNum <= 3;
      totalCapacity++;
      seats.push({
        id: `${label}${colNum}`,
        number: `${n}`,
        type: isHandicapped ? "handicapped" : "normal",
        isBooked: Math.random() > 0.6,
      });
      n++;
    }

    groups[groupIndex].rows.push({ row: label, seats });
  }

  return { id, totalCapacity, rowGroups: groups };
}

const layouts: Record<string, SeatLayout> = {
  screen_001: generateLayout("layout_001", 15, 20),
  screen_002: generateLayout("layout_002", 20, 28),
  screen_003: generateLayout("layout_003", 12, 16),
  screen_004: generateLayout("layout_004", 14, 18),
  screen_005: generateLayout("layout_005", 12, 16),
  screen_006: generateLayout("layout_006", 12, 16),
  screen_007: generateLayout("layout_007", 14, 18),
  screen_008: generateLayout("layout_008", 15, 20),
  screen_009: generateLayout("layout_009", 20, 28),
  screen_010: generateLayout("layout_010", 10, 14),
  screen_011: generateLayout("layout_011", 14, 18),
};

export const cinemas: Cinema[] = [
  {
    id: "cinema_001",
    name: "INOX South City Mall",
    location: "South City Mall, Kolkata",
    distance: "10.0 km",
    cancellable: true,

    features: ["Dolby Atmos", "IMAX", "ScreenX"],

    shows: [
      {
        id: "show_001",
        time: "01:00 PM",
        screen: {
          name: "Screen 1",
          id: "screen_001",
          format: "ScreenX",
          layout: layouts.screen_001,
        },
      },
      {
        id: "show_002",
        time: "01:00 PM",
        screen: {
          name: "Screen 2",
          id: "screen_002",
          format: "IMAX",
          layout: layouts.screen_002,
        },
      },
      {
        id: "show_003",
        time: "03:20 PM",
        screen: {
          name: "Screen 3",
          id: "screen_003",
          format: "2D",
          layout: layouts.screen_003,
        },
      },
      {
        id: "show_004",
        time: "06:00 PM",
        screen: {
          name: "Screen 3",
          id: "screen_003",
          format: "2D",
          layout: layouts.screen_003,
        },
      },
      {
        id: "show_005",
        time: "06:00 PM",
        screen: {
          name: "Screen 4",
          id: "screen_004",
          format: "Dolby Atmos",
          layout: layouts.screen_004,
        },
      },
      {
        id: "show_006",
        time: "08:20 PM",
        screen: {
          name: "Screen 1",
          id: "screen_001",
          format: "ScreenX",
          layout: layouts.screen_001,
        },
      },
    ],
  },

  {
    id: "cinema_002",
    name: "INOX Star Mall",
    location: "Madhyamgram, Kolkata",
    distance: "10.0 km",
    cancellable: true,

    features: ["Dolby Atmos"],

    shows: [
      {
        id: "show_007",
        time: "11:00 AM",
        screen: {
          name: "Screen 1",
          id: "screen_005",
          format: "2D",
          layout: layouts.screen_005,
        },
      },
      {
        id: "show_008",
        time: "01:00 PM",
        screen: {
          name: "Screen 1",
          id: "screen_005",
          format: "2D",
          layout: layouts.screen_005,
        },
      },
      {
        id: "show_009",
        time: "03:20 PM",
        screen: {
          name: "Screen 1",
          id: "screen_005",
          format: "2D",
          layout: layouts.screen_005,
        },
      },
      {
        id: "show_010",
        time: "06:00 PM",
        screen: {
          name: "Screen 2",
          id: "screen_006",
          format: "2D",
          layout: layouts.screen_006,
        },
      },
      {
        id: "show_011",
        time: "06:00 PM",
        screen: {
          name: "Screen 3",
          id: "screen_007",
          format: "Dolby Atmos",
          layout: layouts.screen_007,
        },
      },
      {
        id: "show_012",
        time: "08:20 PM",
        screen: {
          name: "Screen 4",
          id: "screen_008",
          format: "ScreenX",
          layout: layouts.screen_008,
        },
      },
    ],
  },

  {
    id: "cinema_003",
    name: "PVR Diamond Plaza",
    location: "Jessore Road, Kolkata",
    distance: "12.3 km",
    cancellable: true,

    features: ["IMAX"],

    shows: [
      {
        id: "show_013",
        time: "10:30 AM",
        screen: {
          name: "Screen 1",
          id: "screen_009",
          format: "IMAX",
          layout: layouts.screen_009,
        },
      },
      {
        id: "show_014",
        time: "01:45 PM",
        screen: {
          name: "Screen 1",
          id: "screen_009",
          format: "IMAX",
          layout: layouts.screen_009,
        },
      },
      {
        id: "show_015",
        time: "05:00 PM",
        screen: {
          name: "Screen 1",
          id: "screen_009",
          format: "IMAX",
          layout: layouts.screen_009,
        },
      },
      {
        id: "show_016",
        time: "09:15 PM",
        screen: {
          name: "Screen 1",
          id: "screen_009",
          format: "IMAX",
          layout: layouts.screen_009,
        },
      },
    ],
  },

  {
    id: "cinema_004",
    name: "Cinepolis Acropolis Mall",
    location: "Kasba, Kolkata",
    distance: "8.2 km",
    cancellable: false,

    features: ["Dolby Atmos", "4DX"],

    shows: [
      {
        id: "show_017",
        time: "12:15 PM",
        screen: {
          name: "Screen 1",
          id: "screen_010",
          format: "4DX",
          layout: layouts.screen_010,
        },
      },
      {
        id: "show_018",
        time: "04:00 PM",
        screen: {
          name: "Screen 1",
          id: "screen_010",
          format: "4DX",
          layout: layouts.screen_010,
        },
      },
      {
        id: "show_019",
        time: "07:45 PM",
        screen: {
          name: "Screen 2",
          id: "screen_011",
          format: "Dolby Atmos",
          layout: layouts.screen_011,
        },
      },
    ],
  },
];
