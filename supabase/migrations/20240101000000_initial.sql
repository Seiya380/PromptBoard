-- Profiles
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"   ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Prompts
CREATE TABLE public.prompts (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID        REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title       TEXT        NOT NULL,
  content     TEXT        NOT NULL,
  category    TEXT        CHECK (category IN ('Code','Rédaction','Image','Autre')) DEFAULT 'Autre',
  model       TEXT        CHECK (model IN ('Cursor','Lovable','ChatGPT','Claude','Gemini','Autre')),
  rating      INTEGER     CHECK (rating >= 1 AND rating <= 5),
  is_favorite BOOLEAN     DEFAULT FALSE NOT NULL,
  is_public   BOOLEAN     DEFAULT FALSE NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Select own or public prompts" ON public.prompts
  FOR SELECT USING (auth.uid() = user_id OR is_public = TRUE);
CREATE POLICY "Insert own prompts"  ON public.prompts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Update own prompts"  ON public.prompts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Delete own prompts"  ON public.prompts FOR DELETE USING (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, email) VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update updated_at on prompts change
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_prompt_updated
  BEFORE UPDATE ON public.prompts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
