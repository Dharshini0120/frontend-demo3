"use client";
import { useEffect } from "react";

interface SetTitleProps {
    title: string;
}

export default function SetTitle({ title }: SetTitleProps) {
    useEffect(() => {
        document.title = title;
    }, [title]);
    return null;
}
