CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- The first account ever created becomes the admin; later accounts get no role.
CREATE OR REPLACE FUNCTION public.assign_first_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_assign_admin
AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_first_admin();

CREATE TABLE public.experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company text NOT NULL CHECK (char_length(company) BETWEEN 1 AND 80),
  course text NOT NULL CHECK (course IN ('B.Tech','M.Tech','BCA','MCA','BBA','MBA','Journalism')),
  role text NOT NULL CHECK (char_length(role) BETWEEN 1 AND 100),
  location text NOT NULL DEFAULT '' CHECK (char_length(location) <= 80),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 5000),
  author_name text NOT NULL DEFAULT 'Anonymous' CHECK (char_length(author_name) BETWEEN 1 AND 60),
  difficulty text NOT NULL DEFAULT 'Medium' CHECK (difficulty IN ('Easy','Medium','Hard')),
  outcome text NOT NULL DEFAULT 'Offer' CHECK (outcome IN ('Offer','Final round','Rejected','Waiting')),
  helpful integer NOT NULL DEFAULT 0,
  featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX experiences_status_idx ON public.experiences (status, helpful DESC);

GRANT SELECT, INSERT ON public.experiences TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.experiences TO authenticated;
GRANT ALL ON public.experiences TO service_role;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone reads approved stories" ON public.experiences FOR SELECT TO anon, authenticated USING (status = 'approved');
CREATE POLICY "Admins read all stories" ON public.experiences FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Anyone submits a pending story" ON public.experiences FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'pending' AND helpful = 0 AND featured = false);
CREATE POLICY "Admins update stories" ON public.experiences FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete stories" ON public.experiences FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.experiences (company, course, role, location, title, body, author_name, difficulty, outcome, helpful, featured, status, created_at) VALUES
('Google','B.Tech','Software Engineer Intern','Bengaluru','Two coding rounds and a friendly Googleyness chat','Both technical rounds were on arrays and graphs. Interviewers cared more about how I explained my approach than finishing fast.','Rahul M.','Hard','Offer',312,true,'approved',now() - interval '2 days'),
('TCS','B.Tech','Assistant System Engineer','Pune','TCS NQT followed by a short technical and HR round','The aptitude test was time-bound, so practice speed. The technical round covered my final-year project and basic DBMS questions.','Sneha P.','Easy','Offer',241,false,'approved',now() - interval '3 days'),
('Amazon','M.Tech','SDE I','Hyderabad','Leadership principles mattered as much as the code','Every round had one coding question and two behavioural questions. Prepare STAR stories for each leadership principle.','Karthik S.','Hard','Final round',228,false,'approved',now() - interval '5 days'),
('Qualcomm','M.Tech','Embedded Engineer','Bengaluru','Deep dive into C, operating systems and my thesis','They asked about pointers, memory layout and interrupts. Half the panel discussion was about my M.Tech research.','Divya R.','Medium','Offer',154,false,'approved',now() - interval '7 days'),
('Wipro','BCA','Project Engineer','Chennai','Online test, essay writing and a relaxed interview','The essay round surprised me, so keep your writing sharp. The interview covered Java basics and why I chose BCA.','Aman K.','Easy','Offer',187,false,'approved',now() - interval '4 days'),
('Accenture','MCA','Associate Software Engineer','Gurugram','Cognitive test, coding round and a communication check','The coding round had two easy-to-medium problems. The communication assessment was short but you must speak clearly.','Neha G.','Medium','Offer',169,false,'approved',now() - interval '6 days'),
('Deloitte','BBA','Business Analyst','Mumbai','Group discussion decided most of the shortlist','The GD topic was on digital payments. Speaking early with a clear structure helped. The final round was a short case.','Ishita V.','Medium','Offer',143,false,'approved',now() - interval '7 days'),
('McKinsey','MBA','Business Analyst','Delhi','Three case interviews with a strong focus on structure','Practice market-sizing and profitability cases out loud. The partner round tested how I handle pushback on my numbers.','Arjun T.','Hard','Final round',276,false,'approved',now() - interval '14 days'),
('Hindustan Unilever','MBA','Management Trainee','Mumbai','Case, GD and a long conversation about sales','They wanted proof I would enjoy field work. Have a story ready about leading a team under pressure.','Pooja N.','Medium','Offer',198,false,'approved',now() - interval '14 days'),
('The Hindu','Journalism','Trainee Reporter','Chennai','A writing test on a live news story and an editor panel','We had one hour to write a 400-word report from raw notes. The editors asked about sources and fact-checking habits.','Meera J.','Medium','Offer',132,false,'approved',now() - interval '5 days'),
('NDTV','Journalism','Content Producer','Noida','Script writing task and an on-camera voice test','Bring a portfolio of published work. The voice test was short, but they cared a lot about clear pronunciation.','Rohan D.','Easy','Final round',118,false,'approved',now() - interval '7 days');