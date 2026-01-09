/*
  # Fix Function Search Path Security

  ## Overview
  This migration fixes a security lint warning on the `update_updated_at_column` function
  by setting an explicit search_path parameter.

  ## Changes
  
  ### Modified Functions
  - `update_updated_at_column()` - Added explicit `SET search_path = public, pg_catalog`
  
  ## Security Improvements
  
  1. **Fixed Mutable Search Path**: The function now has a deterministic search_path,
     preventing potential security issues where a malicious or misconfigured search_path
     could cause the function to resolve objects from unexpected schemas.
  
  2. **Reliability**: The function's behavior is now consistent regardless of the
     calling role's search_path configuration.

  ## Important Notes
  
  1. This is a non-breaking change - the function behavior remains identical
  2. The trigger using this function continues to work without modification
  3. Using `pg_catalog.now()` ensures the `now()` function is always resolved correctly
*/

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_catalog
AS $$
BEGIN
  NEW.updated_at = pg_catalog.now();
  RETURN NEW;
END;
$$;
