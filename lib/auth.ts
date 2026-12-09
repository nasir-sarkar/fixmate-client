import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { jwt } from "better-auth/plugins"

const client = new MongoClient(process.env.BETTER_AUTH_DB_URI as string)
const db = client.db("fixmatedb")

const trustedOrigins = [
    "http://localhost:3000",
    process.env.BETTER_AUTH_URL,
    ...(process.env.TRUSTED_ORIGINS ?? "").split(","),
]
    .map((origin) => origin?.trim())
    .filter((origin): origin is string => Boolean(origin))

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    trustedOrigins,
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
    },
    user: {
        additionalFields: {
            role: {
                type: ["customer", "technician", "admin"],
                input: true,
                defaultValue: "customer",
            },
            phone: {
                type: "string",
                required: false,
                input: true,
                defaultValue: "",
            },
            area: {
                type: "string",
                required: false,
                input: true,
                defaultValue: "",
            },
            bio: {
                type: "string",
                required: false,
                input: true,
                defaultValue: "",
            },
        },
    },
    hooks: {
        before: createAuthMiddleware(async (ctx) => {
            if (ctx.path === "/update-user" && ctx.body && "role" in ctx.body) {
                throw new APIError("BAD_REQUEST", { message: "Role cannot be changed here" })
            }
            if (ctx.path !== "/sign-up/email") return
            const password = String(ctx.body?.password ?? "")
            if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
                throw new APIError("BAD_REQUEST", {
                    message:
                        "Password must be at least 6 characters with an uppercase and a lowercase letter",
                })
            }
        }),
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const requested = (user as { role?: string }).role
                    return {
                        data: {
                            ...user,
                            role: requested === "technician" ? "technician" : "customer",
                        },
                    }
                },
            },
        },
    },
    session: {
        cookieCache: {
            enabled: true,
            maxAge: 60,
        },
    },
    plugins: [jwt()],
    database: mongodbAdapter(db, {
        client,
    }),
})