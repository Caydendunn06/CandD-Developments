/*
  # Create Project Applications System

  ## Overview
  This migration sets up the database structure for C&D Developments' project quote application system.

  ## New Tables
  
  ### `project_applications`
  Stores all project quote applications submitted through the website.
  
  - `id` (uuid, primary key) - Unique identifier for each application
  - `created_at` (timestamptz) - Timestamp when application was submitted
  - `updated_at` (timestamptz) - Timestamp when application was last updated
  - `company_name` (text) - Applicant's company name
  - `contact_name` (text, required) - Primary contact person's full name
  - `email` (text, required) - Contact email address
  - `phone` (text) - Contact phone number
  - `project_type` (text, required) - Type of software project (web, mobile, custom, etc.)
  - `project_title` (text, required) - Brief title/name for the project
  - `project_description` (text, required) - Detailed description of project requirements
  - `budget_range` (text) - Estimated budget range
  - `timeline` (text) - Desired project timeline
  - `technical_requirements` (text) - Specific technical requirements or technologies
  - `target_audience` (text) - Who will use the software
  - `existing_systems` (text) - Information about existing systems/integrations
  - `additional_notes` (text) - Any additional information
  - `status` (text, default 'new') - Application status (new, reviewing, contacted, quoted, closed)
  - `admin_notes` (text) - Internal notes for admin review
  
  ## Security
  
  ### Row Level Security (RLS)
  - RLS is enabled on `project_applications` table
  - Public users can INSERT their own applications (create only)
  - Only authenticated admin users can SELECT, UPDATE applications
  - No public access to view applications (maintains privacy)
  
  ## Important Notes
  
  1. **Data Privacy**: Applications are private by default - only admins can view
  2. **Status Workflow**: Applications start as 'new' and progress through review stages
  3. **Comprehensive Fields**: Form captures detailed project requirements for accurate quoting
  4. **Admin Notes**: Separate field for internal team communication
*/

-- Create project applications table
CREATE TABLE IF NOT EXISTS project_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  company_name text,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text,
  project_type text NOT NULL,
  project_title text NOT NULL,
  project_description text NOT NULL,
  budget_range text,
  timeline text,
  technical_requirements text,
  target_audience text,
  existing_systems text,
  additional_notes text,
  status text DEFAULT 'new',
  admin_notes text
);

-- Enable RLS
ALTER TABLE project_applications ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert (submit) an application
CREATE POLICY "Anyone can submit project applications"
  ON project_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Only authenticated users (admins) can view applications
CREATE POLICY "Authenticated users can view all applications"
  ON project_applications
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Only authenticated users (admins) can update applications
CREATE POLICY "Authenticated users can update applications"
  ON project_applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index for efficient querying by status
CREATE INDEX IF NOT EXISTS idx_project_applications_status ON project_applications(status);

-- Create index for efficient querying by created_at
CREATE INDEX IF NOT EXISTS idx_project_applications_created_at ON project_applications(created_at DESC);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_project_applications_updated_at
  BEFORE UPDATE ON project_applications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();