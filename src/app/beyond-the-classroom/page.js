"use client";

import React, { useState } from "react";
import { useContent, addSubmission } from "@/lib/content/store";
import BeyondHero from "@/components/beyond-the-classroom/BeyondHero";
import BeyondPillars from "@/components/beyond-the-classroom/BeyondPillars";
import BeyondCalendar from "@/components/beyond-the-classroom/BeyondCalendar";
import BeyondCTA from "@/components/beyond-the-classroom/BeyondCTA";
import ExamReminderModal from "@/components/beyond-the-classroom/ExamReminderModal";

export default function BeyondTheClassroomPage() {
  const { olympiads: olympiadsData, pillars: pillarsData } = useContent("beyondClassroom");
  const [activePillarTab, setActivePillarTab] = useState(0);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [selectedExamForModal, setSelectedExamForModal] = useState(null);
  const [notificationEmail, setNotificationEmail] = useState("");
  const [reminderSuccess, setReminderSuccess] = useState(false);

  const handleOpenReminder = (exam) => {
    setSelectedExamForModal(exam);
    setReminderModalOpen(true);
    setReminderSuccess(false);
  };

  const handleSendReminder = (e) => {
    e.preventDefault();
    if (notificationEmail) {
      addSubmission("examReminders", { email: notificationEmail, exam: selectedExamForModal?.name || "" });
      setReminderSuccess(true);
      setTimeout(() => {
        setReminderModalOpen(false);
        setNotificationEmail("");
        setReminderSuccess(false);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-red-500 selection:text-white">
      {/* 1. Hero Section */}
      <BeyondHero />

      {/* 2. Four Pillars Interactive Section */}
      <BeyondPillars
        pillars={pillarsData}
        activePillarTab={activePillarTab}
        setActivePillarTab={setActivePillarTab}
      />

      {/* 3. Olympiad Calendar Schedule */}
      <BeyondCalendar
        filteredOlympiads={olympiadsData}
        onOpenReminder={handleOpenReminder}
      />

      {/* 4. Call To Action Banner */}
      <BeyondCTA />

      {/* 6. Alert / Notification Modal */}
      <ExamReminderModal
        isOpen={reminderModalOpen}
        onClose={() => setReminderModalOpen(false)}
        exam={selectedExamForModal}
        email={notificationEmail}
        setEmail={setNotificationEmail}
        onSubmit={handleSendReminder}
        isSuccess={reminderSuccess}
      />
    </div>
  );
}
