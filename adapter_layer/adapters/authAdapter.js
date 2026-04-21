export const toLegacyProfile = (profile = {}) => {
  const firstName = profile.firstName?.trim?.() || profile.firstname?.trim?.() || "";
  const lastName = profile.lastName?.trim?.() || profile.lastname?.trim?.() || "";

  const name =
    profile.name?.trim?.() ||
    `${firstName} ${lastName}`.trim() ||
    null;

  const birthdate = profile.birthdate || profile.dob || null;
  const address = profile.address?.trim?.() || null;

  const program =
    profile.program?.trim?.() ||
    `${profile.course?.trim?.() || ""} ${profile.major?.trim?.() || ""}`.trim() ||
    null;

  const studentStatus =
    profile.studentStatus?.trim?.() ||
    profile.studentstatus?.trim?.() ||
    profile.status?.trim?.() ||
    null;

  return {
    name,
    birthdate,
    address,
    program,
    studentStatus,
    status: studentStatus
  };
};

export const createLegacyStudent = async (profile = {}) => {
  const transformedProfile = toLegacyProfile(profile);

  console.log("ADAPTER INPUT:", profile);
  console.log("ADAPTER OUTPUT:", transformedProfile);

  const response = await fetch(
    process.env.LEGACY_STUDENT_API || "http://ais-simulated-legacy.onrender.com/api/students",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transformedProfile),
    }
  );

  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  console.log("LEGACY STATUS:", response.status);
  console.log("LEGACY RESPONSE:", data);

  if (!response.ok) {
    const error = new Error(
      data?.message || `Legacy sync failed with status ${response.status}`
    );
    error.statusCode = response.status;
    throw error;
  }

  return {
    payload: transformedProfile,
    result: data,
  };
};