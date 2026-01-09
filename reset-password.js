const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function resetPassword() {
  const email = 'caydenjdunn08@gmail.com';
  const newPassword = process.argv[2];

  if (!newPassword) {
    console.error('Usage: node reset-password.js <new-password>');
    process.exit(1);
  }

  console.log(`Resetting password for ${email}...`);

  const { data, error } = await supabase.auth.admin.updateUserById(
    '5e0a4f93-e6b3-4204-8b45-5411d00d3d0c',
    { password: newPassword }
  );

  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('Password reset successfully! Try logging in now.');
  }
}

resetPassword();
