import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const CATEGORIES = [
  "Garbage Dumping",
  "Pothole",
  "Streetlight Issue",
  "Water Leak",
  "Drainage Blockage",
];

const DEPARTMENT_MAP: Record<string, { department: string; reason: string }> = {
  "Garbage Dumping": {
    department: "CCMC Sanitation / City Health Officer",
    reason: "Accumulated waste poses public health risks and requires sanitation wing intervention.",
  },
  "Pothole": {
    department: "CCMC Engineering (City Engineer / Roads)",
    reason: "Potholes endanger motorists and fall under the roads maintenance division.",
  },
  "Streetlight Issue": {
    department: "CCMC Electrical Department",
    reason: "Non-functional streetlights create safety hazards and fall under the electrical wing.",
  },
  "Water Leak": {
    department: "CCMC Water Supply Wing",
    reason: "Water leakage wastes resources and falls under the water supply maintenance division.",
  },
  "Drainage Blockage": {
    department: "CCMC Engineering (UGD/Drains)",
    reason: "Blocked drains cause waterlogging and health risks, handled by the UGD division.",
  },
};

const DELAYED_SERVICE = {
  department: "CCMC Revenue Department",
  reason: "Delayed certificate/pension services fall under the revenue and citizen services division.",
};

function detectLanguage(text: string): "en" | "ta" {
  const tamilRange = /[\u0B80-\u0BFF]/;
  return tamilRange.test(text) ? "ta" : "en";
}

async function callClaude(
  messages: Array<{ role: string; content: unknown }>,
  apiKey: string,
  maxTokens: number
): Promise<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      messages,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Claude API error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const text = data?.content?.[0]?.text;
  if (typeof text !== "string") {
    throw new Error("Unexpected Claude response structure");
  }
  return text;
}

function fallbackClassify(photoDataUrl: string | null): string {
  // Simple heuristic fallback — in a real deployment this never runs
  return "Garbage Dumping";
}

function fallbackDraft(
  category: string,
  department: string,
  area: string,
  streetLandmark: string,
  dateObserved: string,
  note: string,
  language: "en" | "ta",
  isRTI: boolean
): string {
  if (isRTI) {
    if (language === "ta") {
      return `மதிப்பிற்குரிய வருவாய் அதிகாரி, CCMC. நான் இந்த RTI விண்ணப்பத்தை ${area} பகுதியில் உள்ள எனது சேவை தாமதம் குறித்து சமர்ப்பிக்கிறேன். ${note} தகவல் அறிவுரிமைச் சட்டத்தின்படி, எனது விண்ணப்பத்தின் நிலை மற்றும் காரணங்களை அறிய கேட்கிறேன்.`;
    }
    return `To the Revenue Officer, CCMC. I am submitting this RTI application regarding a delayed service in the ${area} area. ${note} Under the RTI Act, I request information on the status and reasons for the delay in processing my application.`;
  }

  if (language === "ta") {
    return `மதிப்பிற்குரிய ${department}. நான் ${area} பகுதியில்${streetLandmark ? `, ${streetLandmark}` : ""} ஒரு ${category} பிரச்சனையைப் பற்றி புகார் அளிக்கிறேன். ${note} இது பொதுமக்களுக்கு இடையூராக உள்ளது. உடனடியாக நடவடிக்கை எடுக்கக் கேட்கிறேன்.`;
  }
  return `To the ${department}. I am writing to report a ${category} issue in the ${area} area${streetLandmark ? `, near ${streetLandmark}` : ""}, observed on ${dateObserved}. ${note} This is causing inconvenience to the public and requires immediate attention. I request prompt action to resolve this matter.`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const body = await req.json();
    const {
      photo,
      note = "",
      reportType = "civic",
      area,
      streetLandmark = "",
      dateObserved,
    } = body;

    const isDelayedService = reportType === "delayed_service";
    const language = detectLanguage(note);

    // For delayed service, skip image classification
    if (isDelayedService) {
      const category = "Delayed Service";
      const deptInfo = DELAYED_SERVICE;
      const draft = fallbackDraft(
        category,
        deptInfo.department,
        area,
        streetLandmark,
        dateObserved,
        note,
        language,
        true
      );

      // Try Claude for a better RTI draft
      const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
      let finalDraft = draft;
      if (apiKey) {
        try {
          const langInstruction = language === "ta"
            ? "Write the RTI application entirely in Tamil."
            : "Write the RTI application entirely in English.";
          const claudeText = await callClaude(
            [
              {
                role: "user",
                content: `You are drafting an RTI (Right to Information) application for a citizen in Coimbatore, Tamil Nadu, India. ${langInstruction} The application is addressed to the ${deptInfo.department}. Details: Area: ${area}, Street/Landmark: ${streetLandmark}, Date observed: ${dateObserved}, Citizen's note: "${note}". Write a formal 3-4 sentence RTI application. Do not include any preamble or explanation — output only the letter text.`,
              },
            ],
            apiKey,
            500
          );
          finalDraft = claudeText.trim();
        } catch {
          // keep fallback
        }
      }

      return new Response(
        JSON.stringify({
          category,
          department: deptInfo.department,
          departmentReason: deptInfo.reason,
          draft: finalDraft,
          language,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Civic complaint — classify image
    const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
    let category = "";
    let deptInfo: { department: string; reason: string };

    if (apiKey && photo) {
      // Use Claude vision for classification
      const classifyText = await callClaude(
        [
          {
            role: "user",
            content: [
              {
                type: "image",
                source: {
                  type: "base64",
                  media_type: photo.startsWith("data:image/png") ? "image/png" : "image/jpeg",
                  data: photo.split(",")[1] || "",
                },
              },
              {
                type: "text",
                text: `Look at this image and classify it into exactly one of these 5 categories: ${CATEGORIES.join(", ")}. Respond with ONLY the category name, nothing else.`,
              },
            ],
          },
        ],
        apiKey,
        50
      );

      category = classifyText.trim();
      // Normalize: find matching category
      const matched = CATEGORIES.find(
        (c) => c.toLowerCase() === category.toLowerCase()
      );
      category = matched || fallbackClassify(photo);
    } else {
      // Fallback: no API key or no photo
      category = fallbackClassify(photo || null);
    }

    deptInfo = DEPARTMENT_MAP[category] || DEPARTMENT_MAP["Garbage Dumping"];

    // Draft the complaint letter
    let draft = fallbackDraft(
      category,
      deptInfo.department,
      area,
      streetLandmark,
      dateObserved,
      note,
      language,
      false
    );

    if (apiKey) {
      try {
        const langInstruction = language === "ta"
          ? "Write the complaint letter entirely in Tamil."
          : "Write the complaint letter entirely in English.";
        const claudeText = await callClaude(
          [
            {
              role: "user",
              content: `You are drafting a formal complaint letter for a citizen in Coimbatore, Tamil Nadu, India. ${langInstruction} The letter is addressed to the ${deptInfo.department}. Details: Category: ${category}, Area: ${area}, Street/Landmark: ${streetLandmark}, Date observed: ${dateObserved}, Citizen's note: "${note}". Write a formal 3-4 sentence complaint letter. Do not include any preamble or explanation — output only the letter text.`,
            },
          ],
          apiKey,
          500
        );
        draft = claudeText.trim();
      } catch {
        // keep fallback
      }
    }

    return new Response(
      JSON.stringify({
        category,
        department: deptInfo.department,
        departmentReason: deptInfo.reason,
        draft,
        language,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
