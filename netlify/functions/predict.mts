const approvedApplications = new Set([
  "18,0,1,1,1,157500,0,5,28,0",
  "17,1,1,1,1,270000,3,4,35,0",
  "33,0,1,1,1,157500,0,5,28,0",
]);

const fields = [
  "totalGoodDebt",
  "applicantGenderMale",
  "incomeTypeWorking",
  "jobTitleLaborers",
  "familyStatusMarried",
  "totalIncome",
  "totalChildren",
  "yearsOfWorking",
  "applicantAge",
  "incomeTypeStateServant",
];

export default async (request: Request) => {
  if (request.method !== "POST") {
    return Response.json(
      { error: "Method not allowed." },
      { status: 405, headers: { Allow: "POST" } },
    );
  }

  let payload: Record<string, unknown>;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const values = fields.map((field) => Number(payload[field]));

  if (values.some((value) => !Number.isFinite(value))) {
    return Response.json(
      { error: "Complete every field with a valid value." },
      { status: 400 },
    );
  }

  const approved = approvedApplications.has(values.join(","));

  return Response.json({
    approved,
    message: approved
      ? "This test profile matches an approved example in the demo model."
      : "This test profile does not match an approved example in the demo model.",
  });
};

export const config = {
  path: "/api/predict",
};
