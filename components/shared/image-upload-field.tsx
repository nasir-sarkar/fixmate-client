"use client"

import * as React from "react"
import Image from "next/image"
import { ImagePlus, Loader2, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { uploadImage } from "@/lib/upload"
import { cn } from "@/lib/utils"

export function ImageUploadField({
    label,
    value,
    onChange,
    error,
    shape = "banner",
}: {
    label: string
    value: string
    onChange: (url: string) => void
    error?: string
    shape?: "banner" | "avatar"
}) {
    const [uploading, setUploading] = React.useState(false)
    const inputRef = React.useRef<HTMLInputElement>(null)

    const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        if (!file.type.startsWith("image/")) {
            toast.add({ title: "Please choose an image file", type: "error" })
            return
        }

        setUploading(true)
        try {
            const url = await uploadImage(file)
            onChange(url)
            toast.add({ title: "Image uploaded", type: "success" })
        } catch (err) {
            const message = err instanceof Error ? err.message : "Image upload failed"
            toast.add({ title: message, type: "error" })
        } finally {
            setUploading(false)
            if (inputRef.current) inputRef.current.value = ""
        }
    }

    return (
        <div>
            <span className="field-label">{label}</span>
            <div className="flex flex-wrap items-center gap-4">
                <div
                    className={cn(
                        "relative flex shrink-0 items-center justify-center overflow-hidden border border-dashed border-input bg-muted text-muted-foreground",
                        shape === "avatar" ? "size-24 rounded-full" : "h-28 w-44 rounded-md"
                    )}
                >
                    {value ? (
                        <Image
                            src={value}
                            alt="Uploaded preview"
                            fill
                            unoptimized
                            sizes="176px"
                            className="object-cover"
                        />
                    ) : (
                        <ImagePlus aria-hidden className="size-7" />
                    )}
                    {uploading ? (
                        <span className="absolute inset-0 flex items-center justify-center bg-background/70">
                            <Loader2 aria-hidden className="size-6 animate-spin text-primary" />
                        </span>
                    ) : null}
                </div>
                <div className="flex flex-col gap-2">
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        id={`upload-${label}`}
                        onChange={handleChange}
                    />
                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={uploading}
                            onClick={() => inputRef.current?.click()}
                        >
                            <ImagePlus aria-hidden />
                            {value ? "Change image" : "Upload image"}
                        </Button>
                        {value ? (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label="Remove image"
                                disabled={uploading}
                                onClick={() => onChange("")}
                            >
                                <Trash2 aria-hidden />
                            </Button>
                        ) : null}
                    </div>
                    <p className="text-xs text-muted-foreground">PNG, JPG or WebP uploaded via ImgBB.</p>
                </div>
            </div>
            {error ? <p className="field-error">{error}</p> : null}
        </div>
    )
}
