CREATE OR REPLACE FUNCTION increment_likes(framework_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE frameworks
  SET likes = likes + 1
  WHERE id = framework_id;
END;
$$ LANGUAGE plpgsql;
