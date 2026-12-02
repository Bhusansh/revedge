"use client";

import { useSyncExternalStore } from "react";
import { Clock } from "lucide-react";
import { WEEKLY_STORE_HOURS } from "@/data/home";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";

interface IstStatus {
  dayIndex: number;
  isOpen: boolean;
}

function subscribeToMinuteTick(callback: () => void): () => void {
  const timer = window.setInterval(callback, 60_000);
  return () => window.clearInterval(timer);
}

function getIstMinuteKey(): string {
  const now = new Date();
  const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  const istDate = new Date(istString);
  const dayIndex = istDate.getDay();
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();
  return `${dayIndex}:${minutes}`;
}

function parseIstStatus(key: string | null): IstStatus | null {
  if (!key) return null;
  const [dayStr, minStr] = key.split(":");
  const dayIndex = Number(dayStr);
  const minutes = Number(minStr);

  const todayRow = WEEKLY_STORE_HOURS.find((row) => row.dayIndex === dayIndex);
  const isOpen =
    todayRow !== undefined &&
    todayRow.openMinutes !== null &&
    todayRow.closeMinutes !== null &&
    minutes >= todayRow.openMinutes &&
    minutes < todayRow.closeMinutes;

  return { dayIndex, isOpen };
}

export function StoreHoursSection() {
  const istKey = useSyncExternalStore(
    subscribeToMinuteTick,
    getIstMinuteKey,
    () => null,
  );
  const status = parseIstStatus(istKey);

  return (
    <section id="hours" className="bg-black border-b border-neutral-800 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Store Schedule
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Opening &amp; Closing Hours
            </h2>
            <div className="mt-6 inline-flex items-center gap-2.5 border border-white px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white">
              <Clock className="h-4 w-4" />
              <span>
                {status === null
                  ? "IST (Asia/Kolkata)"
                  : status.isOpen
                    ? "Open Now (IST)"
                    : "Closed Now (IST)"}
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white">
              Standard Majitar showroom timings (Asia/Kolkata). Confirm festival or holiday hours on WhatsApp before visiting.
            </p>
          </FadeIn>

          <div className="lg:col-span-8">
            <StaggerGrid className="border border-neutral-800 bg-black">
              {WEEKLY_STORE_HOURS.map((row, index) => {
                const isToday = status?.dayIndex === row.dayIndex;
                return (
                  <StaggerItem key={row.day}>
                    <div
                      className={`flex items-center justify-between px-6 py-4 ${
                        index !== WEEKLY_STORE_HOURS.length - 1
                          ? "border-b border-neutral-800"
                          : ""
                      } ${isToday ? "border-l-2 border-l-white" : ""}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-white">
                          {row.day}
                        </span>
                        {isToday && (
                          <span className="border border-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                            Today
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-sm text-white">
                        {row.hours}
                      </span>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
