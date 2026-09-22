/*
# Create complaints table for CivicConnect

1. New Tables
- `complaints`
  - `id` (uuid, primary key)
  - `report_type` (text: 'civic' or 'delayed_service')
  - `category` (text: one of Garbage Dumping, Pothole, Streetlight Issue, Water Leak, Drainage Blockage, or Delayed Service)
  - `department` (text: routed department name)
  - `department_reason` (text: one-line routing reason)
  - `area` (text: Coimbatore locality)
  - `street_landmark` (text: street or landmark)
  - `latitude` (float8, nullable)
  - `longitude` (float8, nullable)
  - `date_observed` (date)
  - `note` (text: user's note in Tamil or English)
  - `photo_url` (text: base64 data URL or external URL, nullable)
  - `draft_letter` (text: AI-generated complaint/RTI letter)
  - `letter_language` (text: 'en' or 'ta')
  - `status` (text: Sent / Awaiting / Overdue / Escalated / Resolved)
  - `escalation_letter` (text: auto-generated when escalated, nullable)
  - `linked_complaint_ids` (text[]: IDs of duplicate/linked complaints)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

2. Security
- Enable RLS on `complaints`.
- Allow anon + authenticated CRUD — single-tenant demo app, no sign-in.
*/

CREATE TABLE IF NOT EXISTS complaints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_type text NOT NULL DEFAULT 'civic',
  category text,
  department text,
  department_reason text,
  area text NOT NULL,
  street_landmark text,
  latitude float8,
  longitude float8,
  date_observed date NOT NULL DEFAULT CURRENT_DATE,
  note text DEFAULT '',
  photo_url text,
  draft_letter text,
  letter_language text DEFAULT 'en',
  status text NOT NULL DEFAULT 'Awaiting',
  escalation_letter text,
  linked_complaint_ids text[] DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_complaints" ON complaints;
CREATE POLICY "anon_select_complaints"
ON complaints FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_complaints" ON complaints;
CREATE POLICY "anon_insert_complaints"
ON complaints FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_complaints" ON complaints;
CREATE POLICY "anon_update_complaints"
ON complaints FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_complaints" ON complaints;
CREATE POLICY "anon_delete_complaints"
ON complaints FOR DELETE
TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_complaints_area ON complaints(area);
CREATE INDEX IF NOT EXISTS idx_complaints_category ON complaints(category);
CREATE INDEX IF NOT EXISTS idx_complaints_status ON complaints(status);
CREATE INDEX IF NOT EXISTS idx_complaints_created_at ON complaints(created_at);
