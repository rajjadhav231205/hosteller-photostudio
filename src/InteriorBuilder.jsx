
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  Bed,
  Buildings,
  Check,
  Copy,
  Eye,
  Info,
  Sparkle,
} from "@phosphor-icons/react";

import "./InteriorBuilder.css";
import {
  ReferenceImageUpload,
  CopyImageButton,
} from "./ReferenceImageTools";
import { buildDestinationContext } from "./destinationContext";

/* -------------------------------------------------------
   FIXED BRAND SETTINGS
------------------------------------------------------- */

const HOSTELLER_YELLOW = "#FFE700";

/* -------------------------------------------------------
   INITIAL VALUES
------------------------------------------------------- */

const initialValues = {
  includesHostellerProperty: "",
  propertyName: "",
  location: "",
  propertyArea: "",
  roomType: "",
  roomConfiguration: "",
  occupancy: "",
  peopleVisible: "No",
  guestGender: "",
  interiorSpace: "",
  lighting: "",
  weather: "",
  cameraPerspective: "",
  specificDetails: "",
  aiModel: "chatgpt",
};

/* -------------------------------------------------------
   FORM OPTIONS
------------------------------------------------------- */

const options = {
  propertyArea: [
    "City centre",
    "Mountains",
    "Beach",
    "Forest",
    "Countryside",
    "Heritage area",
    "Lakeside",
    "Coastal",
  ],

  roomType: [
    "Dorm",
    "Private room",
    "Suite",
  ],

  roomConfiguration: [
    "4-bed",
    "6-bed",
    "8-bed",
    "Other",
  ],

  occupancy: [
    "Empty",
    "Partially occupied",
    "Full",
  ],

  guestGender: [
    "Male",
    "Female",
    "Mixed",
    "Not applicable",
  ],

  interiorSpace: [
    "Bedroom",
    "Reception",
    "Café",
    "Lounge",
    "Washroom",
  ],

  lighting: [
    "Morning",
    "Afternoon",
    "Evening",
    "Artificial",
  ],

  weather: [
    "Sunny",
    "Cloudy",
    "Rainy",
    "Foggy",
  ],

  cameraPerspective: [
    "Wide angle",
    "Eye-level",
    "Corner",
    "Top-down",
  ],
};

const modelOptions = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "gemini", label: "Gemini Nano Banana" },
  { value: "claude", label: "Claude" },
];

/* -------------------------------------------------------
   FORM FIELD COMPONENTS
------------------------------------------------------- */

function SelectField({
  label,
  value,
  options,
  onChange,
  required = false,
  hint,
}) {
  return (
    <label className="interior-field">
      <span className="field-label">
        {label}
        {required && <span className="required-mark">*</span>}
      </span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select {label.toLowerCase()}</option>

        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>

      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  multiline = false,
  hint,
}) {
  return (
    <label className="interior-field">
      <span className="field-label">
        {label}
        {required && <span className="required-mark">*</span>}
      </span>

      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}

      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

/* -------------------------------------------------------
   HOSTELLER VISUAL IDENTITY
------------------------------------------------------- */

function buildVisualIdentity() {
  return `
HOSTELLER VISUAL IDENTITY — FIXED BRAND DIRECTION

The image must follow The Hosteller's established photographic identity.

COLOUR AND MATERIAL LANGUAGE:
- Rich, natural wooden surfaces with visible grain and realistic texture.
- Warm earthy neutrals balanced with distinctive yellow accents.
- The exact approved brand yellow is ${HOSTELLER_YELLOW}.
- Yellow is a deliberate and clearly visible brand signature. It must not disappear or become an optional detail.
- Include at least two naturally integrated yellow elements wherever the space allows, such as yellow curtains, cushions, upholstery, bedding accents, lampshades or other appropriate interior details.
- Yellow should be clearly identifiable in the final image, not reduced to a barely noticeable tint.
- Do not use mustard, gold, amber, ochre or alternative yellow shades.
- Use warm golden highlights, natural cream tones, deep but detailed shadows and balanced colour contrast.
- Do not apply a flat yellow filter over the entire photograph.

LIGHTING:
- Natural daylight should feel warm, directional and believable.
- Where appropriate, use sunlight entering through windows, creating realistic highlights and soft shadows.
- Artificial lights should have a warm, inviting glow.
- Retain detail in bright windows and darker corners. Avoid blown-out highlights and crushed shadows.

PHOTOGRAPHIC REALISM:
- Professional hospitality and travel editorial photography.
- High-resolution, crisp, detailed and convincingly photographic.
- Natural skin tones, realistic fabric, wood grain, flooring and surface textures.
- Realistic reflections, shadows, depth and exposure.
- Avoid plastic-looking surfaces, artificial sharpness, excessive HDR and synthetic rendering.

HUMAN EXPERIENCE:
- When guests are present, capture natural candid moments rather than staged catalogue poses.
- Show believable interactions, movement, expressions and genuine emotion.
- People should interact naturally with the actual furniture and environment.
- Preserve realistic anatomy, body proportions, clothing, posture and physical contact with objects.
- Do not force people into an image when the selected occupancy is empty.

COMPOSITION:
- Use a considered editorial composition with a clear visual subject.
- Maintain a readable space, realistic depth and believable perspective.
- The room itself must remain the main subject when creating an interior photograph.
- Keep the image visually rich without unnecessary clutter.

NO VISIBLE BRANDING:
- Do not generate logos, brand names, emblems, signage, lettering, readable text, watermarks or invented symbols.
`;
}

/* -------------------------------------------------------
   SPATIAL LOGIC
------------------------------------------------------- */

function buildSpatialLogic() {
  return `
STRICT PHYSICAL AND SPATIAL REALISM — NON-NEGOTIABLE

The scene must obey real-world architectural, geometric and physical logic.

ROOM GEOMETRY:
- All walls, floors, ceilings, windows, doors and architectural elements must connect correctly.
- Maintain consistent perspective, scale, proportions and vanishing points.
- Furniture must fit naturally within the room and align with the architecture.
- Maintain realistic walking space, circulation and clearances.
- Do not create contradictory room layouts or impossible spatial arrangements.

FURNITURE AND OBJECT PLACEMENT:
- Beds, bunk beds, mattresses, cupboards, wardrobes, tables, chairs and shelves must have physically correct orientations.
- Furniture must rest on the floor or be properly supported.
- Beds must have coherent frames, mattresses, pillows and bedding.
- Bunk beds must have structurally plausible upper and lower sleeping platforms, with realistic ladders, railings and supports wherever applicable.
- Cupboards, doors, drawers and shelves must have consistent dimensions, alignment and construction.
- Objects must not float, intersect, merge into other objects or appear disconnected.
- No furniture should be tilted, rotated or positioned in a way that would be physically impossible.
- All doors, drawers, windows and cupboards must have believable openings and functional clearances.

HUMAN ANATOMY AND INTERACTION:
- Every person must have anatomically correct proportions and natural posture.
- People must sit, stand, walk, lean and lie down in physically possible ways.
- A person leaning on a bunk bed must make contact with a realistic accessible surface.
- Nobody should lean against a vertical mattress, unsupported frame or impossible surface.
- People must not intersect furniture or pass through walls, beds or other objects.
- Hands, arms, legs and feet must have natural positions and correct proportions.
- Ensure realistic contact between people and objects.

OBJECT CONSISTENCY:
- Maintain consistent shapes and dimensions across repeated objects.
- Do not duplicate furniture accidentally.
- Avoid malformed cupboards, distorted bed frames, disconnected handles, inconsistent windows or warped architectural lines.
- Do not create objects that contradict the room's layout.

FINAL REALISM CHECK:
Before finalising the image, ensure every person, piece of furniture and architectural element could genuinely exist in the depicted space. Prioritise physical correctness over decorative complexity.
`;
}

/* -------------------------------------------------------
   MODEL-SPECIFIC INSTRUCTIONS
------------------------------------------------------- */

function buildModelInstructions(model) {
  if (model === "gemini") {
    return `
IMAGE GENERATION INSTRUCTIONS — GEMINI NANO BANANA

Generate one highly realistic photographic image from the complete brief.

PRIORITY ORDER:
1. Correct room architecture, furniture geometry and physical realism.
2. Accurate interpretation of the selected property, space and room configuration.
3. The Hosteller's warm visual identity and clearly visible yellow elements.
4. Natural human behaviour, candid expressions and believable interaction.
5. Professional photographic quality, lighting and composition.
6. Accurate use of the reference image, when one is attached.
7. Believable destination-specific details.

IMPORTANT COLOUR REQUIREMENT:
Do not omit the yellow brand accents. Make the yellow elements visibly present in the actual room, especially through suitable curtains, cushions, upholstery or other appropriate interior details. Use warm golden sunlight and practical lighting without colouring the entire photograph yellow.

Treat the image as a real photograph captured inside a hospitality property, not a 3D render or an artistic interpretation.

Preserve all specified spatial details. Do not redesign the room, invent extra architecture or introduce visually attractive but physically impossible objects.

DESTINATION ACCURACY:
Follow the destination-specific visual context in the brief. Use locally relevant materials, details and atmosphere only where they genuinely suit the property and its location.

Render realistic materials, natural exposure, detailed textures and believable human anatomy. Avoid AI-generated distortions, warped furniture, duplicated objects, malformed hands and inconsistent perspective.

Return the image itself. Do not return an explanation, prompt analysis or text description.
`;
  }

  if (model === "claude") {
    return `
IMAGE GENERATION BRIEF — CLAUDE

Act as a senior hospitality photographer and visual production director.

Translate the following brief into a precise image-generation instruction.

The visual identity is fixed. Do not reinterpret or replace it.

MANDATORY VISUAL REQUIREMENTS:
- Warm, realistic hospitality editorial photography.
- Rich natural wood and warm earthy neutrals.
- Clearly visible yellow brand accents integrated into the interior.
- Use the exact brand yellow ${HOSTELLER_YELLOW}. Do not substitute mustard, gold, amber or ochre.
- Natural warm highlights and balanced shadows.
- Crisp photographic details and realistic surface textures.
- Authentic human expressions and natural interactions whenever people are present.

MANDATORY PHYSICAL REQUIREMENTS:
- Correct architecture and room geometry.
- Physically possible furniture placement and orientation.
- Consistent object scale and perspective.
- Realistic human anatomy and posture.
- Correct contact between people, furniture and surrounding objects.
- No floating, intersecting, warped, duplicated or disconnected elements.

REFERENCE IMAGE REQUIREMENTS:
When an actual Hosteller interior reference photograph is attached, use it as the primary source of truth for the real property and its interior.
Preserve the layout, furniture, architectural details and materials visible in that photograph.
Do not redesign or invent features that conflict with the reference.

DESTINATION ACCURACY:
Use the destination-specific cues supplied in the brief to establish a believable sense of place. Do not force unrelated landmarks, landscapes or architectural styles into the interior.

Do not sacrifice physical accuracy for visual drama.

Keep the property, room type, room configuration and specified details faithful to the brief. Do not invent amenities, windows, furniture or facilities.

The output should feel like an authentic photograph commissioned for a premium hostel and travel brand, not a generic AI-generated interior.

Produce one complete, detailed, ready-to-use image-generation prompt. Do not generate multiple concepts or add an explanation outside the prompt.
`;
  }

  return `
IMAGE GENERATION INSTRUCTIONS — CHATGPT

Create a highly realistic, professional hospitality interior photograph using the complete brief below.

Treat this as a real photograph captured by a professional hospitality and travel photographer, not a 3D render, illustration or conceptual visual.

VISUAL IDENTITY:
Follow The Hosteller's fixed photographic language: rich natural wood, warm earthy neutrals, warm golden highlights, realistic textures and balanced shadows.

The image MUST contain clearly visible yellow elements integrated naturally into the interior. Include at least two suitable yellow details, such as curtains, cushions, upholstery, bedding accents or lampshades.

Use the exact approved yellow ${HOSTELLER_YELLOW}. Do not replace it with mustard, gold, amber, ochre, beige or cream. Do not apply a yellow filter over the entire photograph.

PHOTOGRAPHIC QUALITY:
Use crisp high-resolution detail, natural skin tones, realistic material textures, accurate exposure, natural depth and believable lighting.

PEOPLE:
When present, guests should look candid, expressive and naturally engaged with the space. Ensure correct anatomy, realistic proportions, believable posture and physically possible interaction with furniture.

PHYSICAL ACCURACY:
Maintain correct room geometry, consistent perspective, realistic furniture proportions and physically possible object placement. Every bed, cupboard, table, chair, door and window must be correctly constructed and aligned.

REFERENCE ACCURACY:
When an actual Hosteller interior reference photograph is attached, treat it as the primary source of truth. Preserve the actual layout, architecture, furniture, materials and distinctive details. Do not redesign the room or invent features that conflict with the photograph.

DESTINATION ACCURACY:
Use the destination-specific visual context supplied in the brief to make the space feel locally grounded. Regional materials, craft details, textiles and outside views must be appropriate to the actual property and its location. Do not invent windows or views.

Avoid floating objects, warped furniture, impossible human poses, distorted architecture, duplicated objects, inconsistent perspective and synthetic-looking textures.

The finished image must feel authentic, warm, inviting and professionally photographed while accurately following the specified property and scene brief.
`;
}

/* -------------------------------------------------------
   INTERIOR PROMPT BUILDER
------------------------------------------------------- */

function buildInteriorPrompt(values) {
  const add = (label, value) =>
    value ? `${label}: ${value}.` : "";

  const isHostellerProperty =
    values.includesHostellerProperty === "Yes";

  const people =
    values.peopleVisible === "Yes"
      ? `Guests are visible in the scene${
          values.guestGender &&
          values.guestGender !== "Not applicable"
            ? `, with ${values.guestGender.toLowerCase()} gender presentation`
            : ""
        }.`
      : "No people are visible in the scene.";

  const propertyBrief = isHostellerProperty
    ? `Create an interior photograph of the existing Hosteller property ${
        values.propertyName || "specified in this brief"
      }, located in ${values.location || "the specified location"}.`
    : `Create a hostel interior photograph located in ${
        values.location || "the specified location"
      }. This image is not intended to depict or reproduce a specific existing Hosteller property.`;

  const destinationContext = buildDestinationContext(
    values.location,
    {
      scene: "interior",
      peopleVisible: values.peopleVisible === "Yes",
    }
  );

  const propertyReferenceInstructions = isHostellerProperty
    ? `
ACTUAL HOSTELLER INTERIOR — REFERENCE IMAGE ACCURACY

An optional reference photograph of the actual Hosteller interior may be attached alongside this prompt.

When the photograph is attached, treat it as the primary source of truth for the existing property.

Preserve the actual room identity, spatial layout, room proportions, bed arrangement, furniture, wall finishes, flooring, ceiling, windows, doors, fixtures and distinctive interior details visible in the photograph.

Do not redesign the room or replace its actual furniture with different furniture.

Do not add extra beds, windows, doors, amenities, facilities or architectural features that are not present in the reference.

You may adapt the photographic viewpoint, lighting and atmosphere to the written brief, but do not change the actual physical identity or layout of the interior.

Destination-specific details may guide subtle styling and atmosphere. They must never override the actual property shown in the reference photograph.

If no reference image is attached, follow only the written questionnaire and do not pretend that an unprovided reference photograph exists.
`
    : `
NO SPECIFIC EXISTING HOSTELLER PROPERTY

This image is not intended to represent a specific existing Hosteller property.

Create the interior using the written questionnaire as the primary source of direction.

Do not reproduce or claim to depict the exact interior of a particular existing Hosteller location.

An optional generic interior reference image may be attached. Use it only as broad visual guidance for relevant materials, atmosphere or composition. Do not copy unrelated property-specific features or introduce details that conflict with the written brief.
`;

  const sections = [
    buildModelInstructions(values.aiModel),

    "PROPERTY AND SCENE BRIEF",

    propertyBrief,

    destinationContext,

    add("Property setting", values.propertyArea),
    add("Space being shown", values.interiorSpace),
    add("Room type", values.roomType),
    add("Room configuration", values.roomConfiguration),
    add("Occupancy", values.occupancy),

    people,

    add("Lighting and time of day", values.lighting),
    add("Weather and outside conditions", values.weather),
    add("Camera perspective", values.cameraPerspective),
    add("Specific details to prioritise", values.specificDetails),

    propertyReferenceInstructions,

    buildVisualIdentity(),

    buildSpatialLogic(),

    `
PROPERTY ACCURACY AND AUTHENTICITY

Represent the real guest experience and spatial character described in this brief.

Do not invent facilities, furniture, windows, views, signage, logos, branding or amenities that have not been specified.

Do not add unnecessary decorative elements or redesign the property.

Maintain the selected room type, configuration, occupancy and property setting. The image should look like an authentic photograph of a real operating hostel, with believable construction, furniture, scale and use of space.

Create one finished interior photograph. Do not create a collage, split screen or multiple variations.
`,
  ];

  return sections.filter(Boolean).join("\n\n");
}

/* -------------------------------------------------------
   MAIN INTERIOR BUILDER
------------------------------------------------------- */

export default function InteriorBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [referenceImage, setReferenceImage] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const prompt = useMemo(
    () => buildInteriorPrompt(values),
    [values]
  );

  const isHostellerProperty =
    values.includesHostellerProperty === "Yes";

  const updateValue = (key, value) => {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));

    setCopied(false);
  };

  const resetForm = () => {
    setValues(initialValues);
    setReferenceImage(null);
    setCopied(false);
    setShowPreview(true);
  };

  const requiredComplete = Boolean(
    values.includesHostellerProperty &&
    values.location.trim() &&
    values.roomType &&
    values.interiorSpace &&
    values.lighting
  );

  const completedCount = [
    values.includesHostellerProperty,
    values.propertyName,
    values.location,
    values.propertyArea,
    values.roomType,
    values.roomConfiguration,
    values.occupancy,
    values.interiorSpace,
    values.lighting,
    values.weather,
    values.cameraPerspective,
    values.specificDetails,
  ].filter(Boolean).length;

  const selectedModel =
    modelOptions.find((model) => model.value === values.aiModel)?.label ||
    "ChatGPT";

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);

      alert(
        "Clipboard access failed. Please select and copy the prompt manually."
      );
    }
  };

  return (
    <div className="interior-builder">

      {/* TOP NAVIGATION */}

      <header className="builder-topbar">
        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          Back to categories
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>{" "}
          <strong>Interior</strong>
        </div>

        <div className="builder-status">
          <span className="status-dot" />
          Prompt system active
        </div>
      </header>

      <div className="builder-container">

        {/* PAGE HEADING */}

        <div className="builder-heading">
          <div>
            <div className="builder-eyebrow">
              <Bed size={15} />
              PHOTOGRAPHY CATEGORY / 01
            </div>

            <h1>Interior photography</h1>

            <p>
              Define the property, space and guest experience.
              Your visual identity is automatically maintained across
              every generated prompt.
            </p>
          </div>

          <div className="builder-heading-icon">
            <Buildings size={27} />
          </div>
        </div>

        {/* FORM PROGRESS */}

        <div className="builder-progress">
          <div className="progress-copy">
            <span>FORM COMPLETION</span>
            <strong>{completedCount} / 12 fields</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min((completedCount / 12) * 100, 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="builder-layout">

          {/* LEFT: FORM */}

          <div className="form-column">

            {/* SECTION 01 — HOSTELLER PROPERTY CHECK */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">01</span>

                <div>
                  <h2>Hosteller property reference</h2>
                  <p>
                    Identify whether the image should represent an actual
                    Hosteller property.
                  </p>
                </div>
              </div>

              <div className="conditional-panel">
                <div className="conditional-copy">
                  <strong>
                    Will this image feature an existing property from The Hosteller?
                    <span className="required-mark">*</span>
                  </strong>

                  <span>
                    Choose Yes when the image should accurately represent
                    a real Hosteller property. Choose No for a general
                    hostel interior that does not represent a specific
                    existing property.
                  </span>
                </div>

                <div className="segmented-options">
                  {["No", "Yes"].map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={
                        values.includesHostellerProperty === option
                          ? "selected"
                          : ""
                      }
                      aria-pressed={
                        values.includesHostellerProperty === option
                      }
                      onClick={() => {
                        updateValue("includesHostellerProperty", option);
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {isHostellerProperty && (
                  <div className="conditional-field">
                    <ReferenceImageUpload
                      file={referenceImage}
                      onChange={setReferenceImage}
                      description="Upload an actual photograph of the Hosteller property's interior. Use a photo of the exact room or space you want to represent. This helps preserve the real room layout, beds, furniture, materials, windows, doors and architectural details. This upload is optional."
                    />
                  </div>
                )}
              </div>
            </section>

            {/* SECTION 02 — PROPERTY & LOCATION */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>

                <div>
                  <h2>Property & location</h2>
                  <p>Where is this interior located?</p>
                </div>
              </div>

              <div className="form-grid">
                <TextField
                  label="Hostel / property name"
                  value={values.propertyName}
                  onChange={(v) => updateValue("propertyName", v)}
                  placeholder="e.g. The Hosteller Udaipur"
                />

                <TextField
                  label="Hostel location"
                  value={values.location}
                  onChange={(v) => updateValue("location", v)}
                  placeholder="e.g. Udaipur, Rajasthan, India"
                  required
                  hint="Include city, region and country. Destination cues are generated from this field."
                />

                <SelectField
                  label="Property area"
                  value={values.propertyArea}
                  options={options.propertyArea}
                  onChange={(v) => updateValue("propertyArea", v)}
                />
              </div>
            </section>

            {/* SECTION 03 — ROOM & SPACE */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>

                <div>
                  <h2>Room & space</h2>
                  <p>Define the type and configuration of the interior.</p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Room type"
                  value={values.roomType}
                  options={options.roomType}
                  onChange={(v) => updateValue("roomType", v)}
                  required
                />

                <SelectField
                  label="Room configuration"
                  value={values.roomConfiguration}
                  options={options.roomConfiguration}
                  onChange={(v) => updateValue("roomConfiguration", v)}
                />

                <SelectField
                  label="Interior space"
                  value={values.interiorSpace}
                  options={options.interiorSpace}
                  onChange={(v) => updateValue("interiorSpace", v)}
                  required
                />

                <SelectField
                  label="Occupancy"
                  value={values.occupancy}
                  options={options.occupancy}
                  onChange={(v) => updateValue("occupancy", v)}
                />
              </div>

              <div className="conditional-panel">
                <div className="conditional-copy">
                  <strong>Are people visible in this image?</strong>
                  <span>
                    Guest details appear only when people are part of
                    the scene.
                  </span>
                </div>

                <div className="segmented-options">
                  {["No", "Yes"].map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={
                        values.peopleVisible === option ? "selected" : ""
                      }
                      onClick={() => {
                        updateValue("peopleVisible", option);

                        if (option === "No") {
                          updateValue("guestGender", "");
                        }
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {values.peopleVisible === "Yes" && (
                  <div className="conditional-field">
                    <SelectField
                      label="Guest gender presentation"
                      value={values.guestGender}
                      options={options.guestGender}
                      onChange={(v) => updateValue("guestGender", v)}
                      hint="Only specify this when it matters to the brief."
                    />
                  </div>
                )}
              </div>
            </section>

            {/* SECTION 04 — VISUAL IDENTITY */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">04</span>

                <div>
                  <h2>Visual identity</h2>
                  <p>
                    The Hosteller's photographic style is fixed across
                    all interior images.
                  </p>
                </div>
              </div>

              <div className="brand-guardrail">
                <div className="guardrail-heading">
                  <Sparkle size={16} />
                  <strong>Hosteller visual DNA — locked</strong>
                </div>

                <ul>
                  <li>Rich natural wood and warm earthy neutrals.</li>
                  <li>Distinctive, visible yellow accents in #FFE700.</li>
                  <li>Warm natural highlights and balanced shadows.</li>
                  <li>Realistic textures and professional photography.</li>
                  <li>Natural guest movement and genuine expressions.</li>
                  <li>Accurate architecture, furniture and object placement.</li>
                </ul>
              </div>
            </section>

            {/* SECTION 05 — LIGHT & ENVIRONMENT */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">05</span>

                <div>
                  <h2>Light & environment</h2>
                  <p>Describe the conditions inside and outside.</p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Lighting"
                  value={values.lighting}
                  options={options.lighting}
                  onChange={(v) => updateValue("lighting", v)}
                  required
                />

                <SelectField
                  label="Weather"
                  value={values.weather}
                  options={options.weather}
                  onChange={(v) => updateValue("weather", v)}
                  hint="Relevant when windows or outdoor conditions are visible."
                />
              </div>
            </section>

            {/* SECTION 06 — CAMERA & DETAILS */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">06</span>

                <div>
                  <h2>Camera & details</h2>
                  <p>
                    Guide the framing and highlight important elements.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Camera perspective"
                  value={values.cameraPerspective}
                  options={options.cameraPerspective}
                  onChange={(v) => updateValue("cameraPerspective", v)}
                />
              </div>

              <div className="form-grid single-column">
                <TextField
                  label="Specific details"
                  value={values.specificDetails}
                  onChange={(v) => updateValue("specificDetails", v)}
                  placeholder="e.g. Wooden bunk beds, individual reading lamps, lockers, linen, large windows..."
                  multiline
                  hint="Mention exact features, furniture or amenities you want to show."
                />
              </div>
            </section>

            {/* SECTION 07 — AI MODEL */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">07</span>

                <div>
                  <h2>AI model</h2>
                  <p>
                    Choose which AI platform this prompt is intended for.
                  </p>
                </div>
              </div>

              <div className="interior-field">
                <span className="field-label">Generate prompt for</span>

                <div className="choice-chips">
                  {modelOptions.map((model) => (
                    <button
                      type="button"
                      key={model.value}
                      className={`choice-chip ${
                        values.aiModel === model.value ? "selected" : ""
                      }`}
                      onClick={() => updateValue("aiModel", model.value)}
                    >
                      {values.aiModel === model.value && (
                        <Check size={13} weight="bold" />
                      )}
                      {model.label}
                    </button>
                  ))}
                </div>

                <span className="field-hint">
                  The prompt structure and instructions adapt to the
                  selected model. The Hosteller visual identity stays fixed.
                </span>
              </div>
            </section>

            {/* GENERIC REFERENCE IMAGE — WHEN NO IS SELECTED */}

            {!isHostellerProperty && (
              <ReferenceImageUpload
                file={referenceImage}
                onChange={setReferenceImage}
                description="Upload an optional inspiration or reference photo for the interior. It can guide the general atmosphere, materials, furniture style or composition. It does not need to be an actual Hosteller property."
              />
            )}

            {/* FORM FOOTER */}

            <div className="form-footer">
              <button
                className="reset-button"
                onClick={resetForm}
              >
                <ArrowCounterClockwise size={15} />
                Reset form
              </button>

              <span>
                <Info size={14} />
                Fields marked * are required.
              </span>
            </div>
          </div>

          {/* RIGHT: PROMPT PREVIEW */}

          <aside className="prompt-column">
            <div className="prompt-card">
              <div className="prompt-card-heading">
                <div className="prompt-card-title">
                  <div className="prompt-sparkle">
                    <Sparkle size={17} weight="fill" />
                  </div>

                  <div>
                    <span>LIVE OUTPUT · {selectedModel.toUpperCase()}</span>
                    <h3>Your master prompt</h3>
                  </div>
                </div>

                <span className="live-indicator">LIVE</span>
              </div>

              <div className="prompt-intro">
                Your prompt updates automatically as you fill in the form
                and change the AI model. Destination-specific details are
                added from the location.
              </div>

              <div className="prompt-divider" />

              {showPreview && (
                <div className="prompt-preview">
                  {prompt.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="prompt-note">
                <Info size={15} />

                <p>
                  {isHostellerProperty
                    ? "You selected an existing Hosteller property. Attach the actual interior reference image first, then copy the prompt. The image upload is optional."
                    : "You selected a general hostel interior. An optional inspiration image can guide the visual direction. Copy the image first, then copy the prompt."}
                </p>
              </div>

              <div className="prompt-card-footer">
                <button
                  className="preview-toggle"
                  onClick={() => setShowPreview((current) => !current)}
                >
                  <Eye size={15} />
                  {showPreview ? "Hide preview" : "Show preview"}
                </button>

                <button
                  className="copy-prompt-button"
                  onClick={copyPrompt}
                  disabled={!requiredComplete}
                >
                  {copied ? (
                    <Check size={16} />
                  ) : (
                    <Copy size={16} />
                  )}

                  {copied ? "Copied" : "Copy prompt"}
                </button>
              </div>

              <CopyImageButton file={referenceImage} />

              {!requiredComplete && (
                <div className="prompt-validation">
                  Select Yes or No and complete the required fields to
                  copy your prompt.
                </div>
              )}
            </div>

            {/* BRAND GUARDRAILS */}

            <div className="brand-guardrail">
              <div className="guardrail-heading">
                <Sparkle size={16} />
                <strong>Brand guardrails</strong>
              </div>

              <ul>
                <li>Use the exact yellow #FFE700.</li>
                <li>Yellow accents must remain clearly visible.</li>
                <li>Maintain realistic room proportions and layouts.</li>
                <li>Keep furniture and amenities physically consistent.</li>
                <li>Preserve natural human anatomy and posture.</li>
                <li>Do not invent signage, logos or facilities.</li>
              </ul>
            </div>

            <div className="prompt-note">
              <Info size={15} />

              <p>
                {isHostellerProperty
                  ? "The uploaded property photo takes priority over generic destination architecture and styling cues."
                  : "The entered location guides the destination character without forcing unrelated landmarks, views or regional details into the interior."}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
