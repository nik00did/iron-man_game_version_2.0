import { publicAsset, randomInt } from "./utils.ts"

export type MovablePiece = {
    x: number
    y: number
    width: number
    height: number
}

export type CanvasSize = {
    width: number
    height: number
}

type ObstacleSpawnBase = {
    intervalFactor: number
    width: number
    color: string
    type: string
    getY: (canvas: CanvasSize, height?: number) => number
}

type ObstacleSize =
    | { height: number }
    | { getHeight: () => number }

type ObstacleSpeed =
    | { speedX: number }
    | { getSpeed: () => number }

export type ObstacleSpawn = ObstacleSpawnBase & ObstacleSize & ObstacleSpeed

export type GameStatus = "idle" | "playing" | "paused" | "crashed"

export type SkyStop = {
    zenith: string
    horizon: string
}

export const BASIC_ICON_PATH = publicAsset("assets/icons")
export const BASIC_SOUND_PATH = publicAsset("assets/sounds")

export const CANVAS = {
    width: 1000,
    height: 500,
}

export const TICK_MS = 20

export const PLAYER_SPEED = 4
export const CHARACTER_START_X = 100

export const DIAGONAL_COLORS = {
    UP_RIGHT: "#4aa3de",
    UP_LEFT: "#7ec8e8",
    DOWN_RIGHT: "#e07a5f",
    DOWN_LEFT: "#c97b63",
} as const

export const SKY = {
    PERIOD_MS: 40_000,
    SPEED_STEP: 1,
    LUMINANCE_THRESHOLD: 0.22,
    STOPS: [
        { zenith: "#1e6bb8", horizon: "#7ec8e8" },
        { zenith: "#3d2b5a", horizon: "#e07a5f" },
        { zenith: "#0b1026", horizon: "#3d2b5a" },
        { zenith: "#050816", horizon: "#1a2744" },
        { zenith: "#0b1026", horizon: "#2a3358" },
        { zenith: "#1a2744", horizon: "#c97b63" },
        { zenith: "#4a6fa5", horizon: "#ff9f68" },
        { zenith: "#4aa3de", horizon: "#c5e8f7" },
    ] as const satisfies readonly SkyStop[],
}

export const WAVE = {
    PAUSE_MS: 5_000,
}

export const SPAWN_PHASE = {
    SPAWNING: "spawning",
    DRAINING: "draining",
    PAUSED: "paused",
} as const

export type SpawnPhase = (typeof SPAWN_PHASE)[keyof typeof SPAWN_PHASE]

export const USERNAME = {
    STORAGE_KEY: "iron-man.username",
    MIN_LENGTH: 3,
    MAX_LENGTH: 16,
    PATTERN: /^[a-zA-Z0-9_]+$/,
} as const

export const SCORE_HUD = {
    STORAGE_KEY: "iron-man.topScores",
    MAX_RECORDS: 3,
    FONT: "20px sans-serif",
    FONT_SIZE: 20,
    SCORE_LABEL: "Your score",
    BLAST_LABEL: "Blast",
    BLAST_GAP: 16,
    INK_DARK: "#111827",
    INK_LIGHT: "#f8fafc",
    RANK_COLORS_DARK: ["#b91c1c", "#a16207", "#166534"],
    RANK_COLORS_LIGHT: ["#f87171", "#facc15", "#4ade80"],
    SCORE_Y: 16,
    RANK_X: 16,
    RANK_Y: 16,
    RANK_GAP: 8,
}

const OBSTACLE_ICON_PATH = `${BASIC_ICON_PATH}/obstacles`
const CONTROL_ICON_PATH = `${BASIC_ICON_PATH}/controls`
const IRON_MAN_ICON_PATH = `${BASIC_ICON_PATH}/character/ironMan`

const OBSTACLE_ICONS = {
    CLOUD: `${OBSTACLE_ICON_PATH}/cloud.svg`,
    PLANE: `${OBSTACLE_ICON_PATH}/plane.svg`,
    BUILDING: `${OBSTACLE_ICON_PATH}/building.svg`,
}

const CONTROL_ICONS = {
    START: `${CONTROL_ICON_PATH}/start.svg`,
    PAUSE: `${CONTROL_ICON_PATH}/pause.svg`,
    RESUME: `${CONTROL_ICON_PATH}/resume.svg`,
    RESTART: `${CONTROL_ICON_PATH}/restart.svg`,
}

const IRON_MAN_ICONS = {
    IRON_MAN: `${IRON_MAN_ICON_PATH}/iron-man.png`,
    MOVE_LEFT: `${IRON_MAN_ICON_PATH}/iron-man(move-left).png`,
    MOVE_RIGHT: `${IRON_MAN_ICON_PATH}/iron-man(move).png`,
    MOVE_UP: `${IRON_MAN_ICON_PATH}/iron-man.png`,
    MOVE_DOWN: `${IRON_MAN_ICON_PATH}/iron-man(down).png`,
}

export const ICONS = {
    ...OBSTACLE_ICONS,
    ...CONTROL_ICONS,
    ...IRON_MAN_ICONS,
}

export const SOUND_ENABLED = false

export function isSoundEnabled(): boolean {
    return SOUND_ENABLED
}

export const SOUNDS = {
    FIRST_FIGHT: `${BASIC_SOUND_PATH}/First fight.mp3`,
    LOVE_ME_AGAIN: `${BASIC_SOUND_PATH}/love me again.mp3`,
}

export const KEYS = {
    LEFT: "ArrowLeft",
    UP: "ArrowUp",
    RIGHT: "ArrowRight",
    DOWN: "ArrowDown",
}

export const GAME_STATUS = {
    IDLE: "idle",
    PLAYING: "playing",
    PAUSED: "paused",
    CRASHED: "crashed",
} as const satisfies Record<string, GameStatus>

export const GAME_KEYS = {
    START: "Enter",
    PAUSE: "p",
    PAUSE_ALT: "Escape",
    SHOOT: " ",
}

export const GAME_CONTROLS = {
    WRAPPER_CLASS: "game",
    VEIL_CLASS: "game-veil",
    BUTTON_CLASS: "game-btn",
    START_CLASS: "start",
    PAUSE_CLASS: "pause",
    RESUME_CLASS: "resume",
    RESTART_CLASS: "restart",
    HELP_CLASS: "game-help",
    HELP_BLAST_CLASS: "game-help-blast",
    HELP_SCORE_CLASS: "game-help-score",
}

export const GAME_HELP_LINES = [
    "Arrows — fly (right speeds up, left slows vs the city)",
    "Center play — start (Enter)",
    "Top-right pause / resume (P / Esc)",
    "Center replay — restart after a crash",
    "Collect tokens for ammo (max 3) and score; Space fires",
    "Score is flight time plus tokens",
] as const

export const ENTITY_TYPE = {
    CLOUD: "cloud",
    PLANE: "plane",
    CHARACTER: "character",
    BUILDING: "building",
    ENERGY_TOKEN: "energy-token",
    BLAST: "blast",
}

export const BLAST = {
    SIZE: 10,
    COLOR: "#ffd400",
    COLOR_DARK: "#111827",
    SPEED: 10,
    MAX_AMMO: 3,
} as const

export const ENERGY_TOKEN = {
    SIZE: 50,
    SPEED: -2,
    GAP_CHANCE: 0.35,
    MAX_ON_SCREEN: 2,
    Y_MIN: 80,
    POINTS: 1,
    CORE: "#e8fbff",
    MID: "#4aa3de",
    EDGE: "#0a6a8a",
} as const

export const OBSTACLE_SPAWN = {
    CLOUD_Y_FROM_BOTTOM: { min: 320, max: 450 },
    PLANE_Y_FROM_BOTTOM: { min: 370, max: 490 },
    PLANE_SPEED: { min: -6, max: -3 },
    BUILDING_SPEED: -2,
    BUILDING_HEIGHT: { min: 20, max: 300 },
} as const

export const OBSTACLES: {
    ENABLED: boolean
    SPAWNS: ObstacleSpawn[]
} = {
    ENABLED: true,
    SPAWNS: [
        {
            speedX: -3,
            intervalFactor: 5,
            width: 100,
            height: 60,
            color: ICONS.CLOUD,
            type: ENTITY_TYPE.CLOUD,
            getY: (canvas): number =>
                canvas.height -
                randomInt(
                    OBSTACLE_SPAWN.CLOUD_Y_FROM_BOTTOM.min,
                    OBSTACLE_SPAWN.CLOUD_Y_FROM_BOTTOM.max,
                ),
        },
        {
            intervalFactor: 13,
            width: 80,
            height: 30,
            color: ICONS.PLANE,
            type: ENTITY_TYPE.PLANE,
            getSpeed: (): number =>
                randomInt(
                    OBSTACLE_SPAWN.PLANE_SPEED.min,
                    OBSTACLE_SPAWN.PLANE_SPEED.max,
                ),
            getY: (canvas): number =>
                canvas.height -
                randomInt(
                    OBSTACLE_SPAWN.PLANE_Y_FROM_BOTTOM.min,
                    OBSTACLE_SPAWN.PLANE_Y_FROM_BOTTOM.max,
                ),
        },
        {
            speedX: OBSTACLE_SPAWN.BUILDING_SPEED,
            intervalFactor: 2,
            width: 60,
            color: ICONS.BUILDING,
            type: ENTITY_TYPE.BUILDING,
            getHeight: (): number =>
                randomInt(
                    OBSTACLE_SPAWN.BUILDING_HEIGHT.min,
                    OBSTACLE_SPAWN.BUILDING_HEIGHT.max,
                ),
            getY: (canvas, height = 0): number => canvas.height - height,
        },
    ],
}
