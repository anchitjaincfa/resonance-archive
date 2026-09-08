export const productRoutes = [
  "/",
  "/discover",
  "/instruments/reed-harmonium-study",
  "/instruments/reed-harmonium-study/provenance",
  "/verify",
  "/lab/tuning",
  "/submit",
  "/library",
  "/studio",
  "/model",
  "/rights",
  "/pricing",
  "/roadmap",
  "/about",
  "/collaborators",
  "/manifest",
] as const;

export type ProductRoute = (typeof productRoutes)[number];
