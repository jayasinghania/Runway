export type Profile = {
  id: string;
  email: string | null;
  start_date: string | null;
  created_at: string;
};

export type DsaProblem = {
  id: number;
  day_number: number;
  week_number: number;
  pattern: string;
  lc_number: number | null;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard" | "—";
  est_minutes: number | null;
  lc_slug: string | null;
  notes: string | null;
  position: number;
  is_review: boolean;
};

export type DsaProgress = {
  user_id: string;
  problem_id: number;
  status: "Not started" | "In progress" | "Done" | "Revisit";
  user_notes: string | null;
  updated_at: string;
};

export type CsTopic = {
  id: number;
  subject: string;
  position: number;
  title: string;
  what_to_know: string;
  questions: string;
  resource: string | null;
};

export type CsProgress = {
  user_id: string;
  topic_id: number;
  status: "Not started" | "Learning" | "Comfortable" | "Revisit";
  user_notes: string | null;
  updated_at: string;
};

export type SdBlock = {
  id: number;
  position: number;
  name: string;
  what_it_is: string;
  when_to_use: string;
};

export type SdQuestion = {
  id: number;
  position: number;
  tier: "T1" | "T2" | "T3";
  title: string;
  what_it_tests: string;
  key_components: string;
  est_minutes: number | null;
  followups: string | null;
};