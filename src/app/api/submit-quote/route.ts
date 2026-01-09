import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const supabase = createClient();

    const applicationData = {
      company_name: body.companyName || null,
      contact_name: body.contactName,
      email: body.email,
      phone: body.phone || null,
      project_type: body.projectType,
      project_title: body.projectTitle,
      project_description: body.projectDescription,
      budget_range: body.budgetRange || null,
      timeline: body.timeline || null,
      technical_requirements: body.technicalRequirements || null,
      target_audience: body.targetAudience || null,
      existing_systems: body.existingSystems || null,
      additional_notes: body.additionalNotes || null,
    };

    const { data, error } = await supabase
      .from('project_applications')
      .insert([applicationData])
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to submit application' },
        { status: 500 }
      );
    }

    if (data && process.env.RESEND_API_KEY) {
      try {
        await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/send-application-notification`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ application: data }),
        });
      } catch (notificationError) {
        console.error('Error sending notification:', notificationError);
      }
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
