-- The poll owns this table only. Date boundaries follow Beijing time.
CREATE TABLE IF NOT EXISTS public.quoteflow_poll_daily (
  day date NOT NULL,
  choice text NOT NULL CHECK (choice IN ('price', 'draft', 'excel', 'delivery')),
  votes integer NOT NULL CHECK (votes BETWEEN 1 AND 1000),
  PRIMARY KEY (day, choice)
);
REVOKE ALL ON public.quoteflow_poll_daily FROM PUBLIC;
