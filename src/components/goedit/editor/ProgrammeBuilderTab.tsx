"use client";

import React, { useState } from "react";
import { Canvas, Line, Rect, Textbox } from "fabric";

interface ProgrammeBuilderTabProps {
  canvas: Canvas | null;
  docWidth: number;
  docHeight: number;
  onDone: () => void;
}

const PROGRAMME_THEMES = [
  { id: "sunday", label: "Sunday Worship", bg: "#0F172A", accent: "#D4AF37", text: "#FFFFFF" },
  { id: "prayer", label: "Prayer Meeting", bg: "#1E1B4B", accent: "#A5B4FC", text: "#FFFFFF" },
  { id: "youth", label: "Youth Conference", bg: "#18181B", accent: "#A3E635", text: "#FFFFFF" },
  { id: "pastors", label: "Pastors' Conference", bg: "#FAF6EE", accent: "#B45309", text: "#1F2937" },
  { id: "revival", label: "Revival Meeting", bg: "#1A0B08", accent: "#F97316", text: "#FFFFFF" },
  { id: "wedding", label: "Wedding Programme", bg: "#FFFDF8", accent: "#B45309", text: "#1F2937" },
  { id: "funeral", label: "Funeral / Memorial", bg: "#111827", accent: "#CBD5E1", text: "#F8FAFC" },
  { id: "christmas", label: "Christmas Programme", bg: "#450A0A", accent: "#FDE68A", text: "#FFFFFF" },
  { id: "easter", label: "Easter Programme", bg: "#FFFBEB", accent: "#D97706", text: "#1E293B" },
];

export function ProgrammeBuilderTab({
  canvas,
  docWidth,
  docHeight,
  onDone,
}: ProgrammeBuilderTabProps) {
  const [themeId, setThemeId] = useState("sunday");
  const [churchName, setChurchName] = useState("GRACE COMMUNITY CHURCH");
  const [eventTitle, setEventTitle] = useState("SUNDAY WORSHIP SERVICE");
  const [dateTime, setDateTime] = useState("Sunday • 9:00 AM & 11:00 AM");
  const [venue, setVenue] = useState("Main Sanctuary, 42 Faith Avenue");
  const [pastorName, setPastorName] = useState("Senior Pastor: Rev. David Cole");
  const [guestSpeaker, setGuestSpeaker] = useState("Guest Speaker: Pastor Samuel Luke");
  const [worshipLeader, setWorshipLeader] = useState("Worship Lead: Hannah Grace");
  const [bibleVerse, setBibleVerse] = useState(
    "“Enter His gates with thanksgiving and His courts with praise.” — Psalm 100:4"
  );
  const [schedule, setSchedule] = useState(
    "09:00 AM — Opening Prayer & Praise\n09:30 AM — Choir Ministration\n10:00 AM — Word & Altar Call\n11:15 AM — Announcements & Benediction"
  );

  function buildProgrammeOnCanvas() {
    if (!canvas) return;
    const theme = PROGRAMME_THEMES.find((t) => t.id === themeId) || PROGRAMME_THEMES[0];

    canvas.clear();
    canvas.backgroundColor = theme.bg;

    const pad = Math.round(docWidth * 0.07);
    const contentW = docWidth - pad * 2;

    const border = new Rect({
      left: pad * 0.55,
      top: pad * 0.55,
      width: docWidth - pad * 1.1,
      height: docHeight - pad * 1.1,
      fill: "transparent",
      stroke: theme.accent,
      strokeWidth: 3,
      rx: 18,
      ry: 18,
    });
    (border as Rect & { name?: string }).name = "Programme Frame";
    canvas.add(border);

    const churchTxt = new Textbox(churchName.toUpperCase(), {
      left: pad,
      top: Math.round(docHeight * 0.065),
      width: contentW,
      fontSize: Math.round(docWidth * 0.026),
      fontFamily: "Plus Jakarta Sans, sans-serif",
      fontWeight: "bold",
      charSpacing: 180,
      fill: theme.accent,
      textAlign: "center",
    });
    canvas.add(churchTxt);

    const titleTxt = new Textbox(eventTitle, {
      left: pad,
      top: Math.round(docHeight * 0.115),
      width: contentW,
      fontSize: Math.round(docWidth * 0.062),
      fontFamily: "Playfair Display, Georgia, serif",
      fontWeight: "bold",
      fill: theme.text,
      textAlign: "center",
      lineHeight: 1.12,
    });
    canvas.add(titleTxt);

    const metaTxt = new Textbox(`${dateTime}\n${venue}`, {
      left: pad,
      top: Math.round(docHeight * 0.255),
      width: contentW,
      fontSize: Math.round(docWidth * 0.025),
      fontFamily: "Plus Jakarta Sans, sans-serif",
      fill: theme.text,
      textAlign: "center",
      lineHeight: 1.45,
      opacity: 0.9,
    });
    canvas.add(metaTxt);

    const divider = new Line([0, 0, contentW * 0.7, 0], {
      left: docWidth / 2 - (contentW * 0.7) / 2,
      top: Math.round(docHeight * 0.34),
      stroke: theme.accent,
      strokeWidth: 2,
    });
    canvas.add(divider);

    const scheduleCard = new Rect({
      left: pad,
      top: Math.round(docHeight * 0.37),
      width: contentW,
      height: Math.round(docHeight * 0.32),
      fill: theme.bg === "#FFFDF8" || theme.bg === "#FAF6EE" || theme.bg === "#FFFBEB" ? "#FFFFFF" : "rgba(255,255,255,0.06)",
      stroke: theme.accent,
      strokeWidth: 1.5,
      rx: 16,
      ry: 16,
    });
    canvas.add(scheduleCard);

    const scheduleTitle = new Textbox("ORDER OF PROGRAMME", {
      left: pad + 24,
      top: Math.round(docHeight * 0.39),
      width: contentW - 48,
      fontSize: Math.round(docWidth * 0.024),
      fontFamily: "Plus Jakarta Sans, sans-serif",
      fontWeight: "bold",
      charSpacing: 150,
      fill: theme.accent,
      textAlign: "left",
    });
    canvas.add(scheduleTitle);

    const scheduleBody = new Textbox(schedule, {
      left: pad + 24,
      top: Math.round(docHeight * 0.435),
      width: contentW - 48,
      fontSize: Math.round(docWidth * 0.025),
      fontFamily: "Plus Jakarta Sans, sans-serif",
      fill: theme.text,
      textAlign: "left",
      lineHeight: 1.6,
    });
    canvas.add(scheduleBody);

    const leadersTxt = new Textbox(
      `${pastorName}\n${guestSpeaker}\n${worshipLeader}`,
      {
        left: pad,
        top: Math.round(docHeight * 0.72),
        width: contentW,
        fontSize: Math.round(docWidth * 0.024),
        fontFamily: "Plus Jakarta Sans, sans-serif",
        fill: theme.text,
        textAlign: "center",
        lineHeight: 1.5,
      }
    );
    canvas.add(leadersTxt);

    const verseTxt = new Textbox(bibleVerse, {
      left: pad + 20,
      top: Math.round(docHeight * 0.855),
      width: contentW - 40,
      fontSize: Math.round(docWidth * 0.023),
      fontFamily: "Cormorant Garamond, Georgia, serif",
      fontStyle: "italic",
      fill: theme.accent,
      textAlign: "center",
      lineHeight: 1.35,
    });
    canvas.add(verseTxt);

    canvas.requestRenderAll();
    onDone();
  }

  return (
    <div className="space-y-3 text-xs">
      <div>
        <label className="block font-semibold text-go-charcoal mb-1">
          Programme Type
        </label>
        <select
          value={themeId}
          onChange={(e) => {
            const id = e.target.value;
            setThemeId(id);
            const found = PROGRAMME_THEMES.find((t) => t.id === id);
            if (found) setEventTitle(found.label.toUpperCase());
          }}
          className="w-full rounded-lg border border-go-border bg-white px-2.5 py-2 text-xs"
        >
          {PROGRAMME_THEMES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold mb-1">Church Name</label>
        <input
          value={churchName}
          onChange={(e) => setChurchName(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Event Title</label>
        <input
          value={eventTitle}
          onChange={(e) => setEventTitle(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <div className="grid grid-cols-1 gap-2">
        <div>
          <label className="block font-semibold mb-1">Date & Time</label>
          <input
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Venue</label>
          <input
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
          />
        </div>
      </div>

      <div>
        <label className="block font-semibold mb-1">Pastor / Host</label>
        <input
          value={pastorName}
          onChange={(e) => setPastorName(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Guest Speaker</label>
        <input
          value={guestSpeaker}
          onChange={(e) => setGuestSpeaker(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Worship Leader</label>
        <input
          value={worshipLeader}
          onChange={(e) => setWorshipLeader(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Programme Schedule</label>
        <textarea
          rows={4}
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Bible Verse</label>
        <textarea
          rows={2}
          value={bibleVerse}
          onChange={(e) => setBibleVerse(e.target.value)}
          className="w-full rounded-lg border border-go-border px-2.5 py-1.5"
        />
      </div>

      <button
        type="button"
        onClick={buildProgrammeOnCanvas}
        className="w-full rounded-xl bg-go-charcoal py-2.5 text-xs font-bold text-white hover:bg-black transition"
      >
        Generate Editable Programme
      </button>
    </div>
  );
}
