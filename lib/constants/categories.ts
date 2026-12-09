import {
    Cable,
    Laptop,
    Refrigerator,
    Smartphone,
    Snowflake,
    Tv,
    WashingMachine,
    type LucideIcon,
} from "lucide-react"
import type { ServiceCategory } from "@/lib/types/service"

export type CategoryMeta = {
    name: ServiceCategory
    icon: LucideIcon
    blurb: string
    tone: string
}

export const CATEGORY_META: CategoryMeta[] = [
    {
        name: "Smartphone",
        icon: Smartphone,
        blurb: "Screens, batteries, ports",
        tone: "bg-indigo-100 text-indigo-700",
    },
    {
        name: "Laptop & PC",
        icon: Laptop,
        blurb: "Upgrades, cooling, OS",
        tone: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    },
    {
        name: "AC",
        icon: Snowflake,
        blurb: "Cleaning, gas, installation",
        tone: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    },
    {
        name: "Refrigerator",
        icon: Refrigerator,
        blurb: "Cooling and compressor care",
        tone: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
    },
    {
        name: "TV",
        icon: Tv,
        blurb: "Panels, backlight, mounting",
        tone: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    },
    {
        name: "Washing Machine",
        icon: WashingMachine,
        blurb: "Drum, motor, servicing",
        tone: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    },
    {
        name: "Electrical",
        icon: Cable,
        blurb: "Wiring, breakers, switches",
        tone: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    },
]
