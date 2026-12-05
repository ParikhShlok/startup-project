export type FounderApplication = {
  fullName: string;
  workEmail: string;
  company: string;
  website?: string;
  profile?: string;
  role: string;
  building: string;
  needs: string;
  newsletterOptIn: boolean;
};

export async function submitApplication(application: FounderApplication): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_N8N_APPLICATION_WEBHOOK;
  if (!endpoint) {
    throw new Error("Applications are not connected yet. Please try again later.");
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(application),
    });
  } catch {
    throw new Error("We couldn’t reach the application service. Check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error("Your application could not be submitted. Please try again in a moment.");
  }
}
