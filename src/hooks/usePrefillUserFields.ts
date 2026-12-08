"use client";

import { useState } from "react";

export type PrefillFields = {
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
};

/**
 * Basit form durumu (state + onChange + reset).
 * Ziyaretçi hesabı olmadığı için oturumdan otomatik doldurma yoktur.
 */
export function usePrefillUserFields<T extends PrefillFields>(
    initial: T,
    _keys: (keyof T)[] = ["name", "email", "phone", "company"]
): [T, (key: keyof T, value: string) => void, (values?: Partial<T>) => void] {
    void _keys;
    const [form, setForm] = useState<T>(initial);

    const onChange = (key: keyof T, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const reset = (values?: Partial<T>) => {
        setForm(values ? { ...initial, ...values } : initial);
    };

    return [form, onChange, reset];
}
