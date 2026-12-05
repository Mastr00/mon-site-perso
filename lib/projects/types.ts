export type BilingualText = {
  fr: string;
  en: string;
};

export type ProjectMetric = {
  value: string;
  label: BilingualText;
};

export type Project = {
  id: string;
  title: BilingualText;
  desc: BilingualText;
  descShort: BilingualText;
  idea: BilingualText;
  challenges: BilingualText;
  solution: BilingualText;
  tags: string[];
  demo: string;
  repo: string;
  image: string;
  hardware: string[];
  /** YouTube link, video file (mp4/webm) or animated GIF. */
  video: string;
  /** Image of the schematic or PCB. */
  schematic: string;
  metrics: ProjectMetric[];
};

export type AdminProject = Project & { published: boolean; displayOrder: number };

export type ProjectInput = Partial<AdminProject> & { id: string };
