
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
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

const modelOptions = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "gemini", label: "Gemini Nano Banana" },
  { value: "claude", label: "Claude" },
];

/* -------------------------------------------------------
   INITIAL VALUES
------------------------------------------------------- */

const initialValues = {
  includesHostellerProperty: "",
  propertyName: "",
  location: "",
  buildingType: "",
  architectureStyle: "",
  surroundings: "",
  viewpoint: "",
  timeOfDay: "",
  weather: "",
  season: "",
  peoplePresent: "None",
  peopleGender: "",
  activity: "",
  landscapeElements: [],
  specificDetails: "",
  photoDirection: "",
  aiModel: "chatgpt",
};

/* -------------------------------------------------------
   FORM OPTIONS
------------------------------------------------------- */

const options = {
  buildingType: [
    "Independent building",
    "Heritage building",
    "Apartment conversion",
    "Standalone hostel",
    "Hotel / resort",
    "Palace / heritage monument",
    "Restaurant / café",
    "Commercial building",
    "Beach-facing property",
    "Other",
  ],

  architectureStyle: [
    "Contemporary",
    "Traditional",
    "Rustic",
    "Minimal",
    "Industrial",
    "Heritage",
    "Colonial",
    "Indo-European",
    "Rajasthani",
    "Mediterranean",
    "Coastal",
    "Not applicable",
  ],

  surroundings: [
    "Urban",
    "City centre",
    "Mountains",
    "Beach",
    "Forest",
    "Countryside",
    "Residential neighbourhood",
    "Heritage district",
    "Lakeside",
    "Coastal",
    "Waterfront",
    "Desert",
    "Garden",
    "Public square",
  ],

  viewpoint: [
    "Front elevation",
    "Side elevation",
    "Wide facade",
    "Street-level",
    "Entrance close-up",
    "Angled view",
    "Courtyard",
    "Rooftop",
    "Elevated view",
    "Aerial view",
    "Landscape view",
    "Eye-level",
  ],

  timeOfDay: [
    "Sunrise",
    "Morning",
    "Midday",
    "Afternoon",
    "Golden hour",
    "Blue hour",
    "Evening",
    "Night",
  ],

  weather: [
    "Sunny",
    "Clear sky",
    "Cloudy",
    "Overcast",
    "Rainy",
    "Post-rain",
    "Foggy",
    "Misty",
  ],

  season: [
    "Summer",
    "Monsoon",
    "Winter",
    "Spring",
    "Autumn",
  ],

  peoplePresent: [
    "None",
    "Few people",
    "Guests arriving",
    "Passers-by",
    "Small group",
    "Lively group",
  ],

  peopleGender: [
    "Male",
    "Female",
    "Mixed",
    "Not specified",
  ],

  landscapeElements: [
    "Trees",
    "Hills",
    "Mountains",
    "Roads",
    "Lake",
    "Beach",
    "Garden",
    "Outdoor seating",
    "Neighbouring buildings",
    "Street elements",
    "Local vegetation",
    "Coconut palms",
    "Waterfront",
    "Heritage details",
    "Terracotta roofs",
  ],
};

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
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">
          Select {label.toLowerCase()}
        </option>

        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>

      {hint && (
        <span className="field-hint">{hint}</span>
      )}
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
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      )}

      {hint && (
        <span className="field-hint">{hint}</span>
      )}
    </label>
  );
}

function MultiSelectField({
  label,
  values,
  options,
  onChange,
  hint,
}) {
  const toggleOption = (option) => {
    onChange(
      values.includes(option)
        ? values.filter((item) => item !== option)
        : [...values, option]
    );
  };

  return (
    <div className="interior-field">
      <span className="field-label">{label}</span>

      <div className="choice-chips">
        {options.map((option) => (
          <button
            type="button"
            key={option}
            className={`choice-chip ${
              values.includes(option) ? "selected" : ""
            }`}
            onClick={() => toggleOption(option)}
          >
            {values.includes(option) && (
              <Check size={13} weight="bold" />
            )}

            {option}
          </button>
        ))}
      </div>

      {hint && (
        <span className="field-hint">{hint}</span>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   MODEL INSTRUCTIONS
------------------------------------------------------- */

function buildModelInstructions(model) {
  if (model === "gemini") {
    return `
IMAGE GENERATION — GEMINI NANO BANANA

Generate ONE completely new, photorealistic exterior photograph using the complete written brief below.

Use the selected scene type, location, building type, architectural style, surroundings, viewpoint, weather and time of day accurately.

COMPULSORY HOSTELLER YELLOW:
Use the exact colour ${HOSTELLER_YELLOW} as the only yellow shade. Include at least two clearly visible exterior accents in this exact colour, integrated naturally into suitable physical elements. Do not substitute mustard, gold, amber, ochre or another yellow shade. Do not apply a yellow filter.

NO VISIBLE BRANDING:
Do not generate any logo, brand name, emblem, signage, lettering, readable text, watermark or invented symbol.

ARCHITECTURAL REALISM:
Maintain believable building proportions, materials, windows, entrances, facade construction, perspective and environmental context. Do not invent unsupported architecture or landmarks.

DESTINATION ACCURACY:
Follow the destination-specific visual context in the brief. Use only locally appropriate details and avoid combining unrelated landscapes or architectural styles.

Create a professional hospitality and travel editorial photograph, not a 3D render or an imaginary architectural concept.

Return one finished image, not an explanation.
`;
  }

  if (model === "claude") {
    return `
EXTERIOR PHOTOGRAPHY PROMPT PREPARATION — CLAUDE

Act as a professional hospitality, travel and architectural photographer and image-prompt writer.

Translate the supplied scene brief into one detailed, ready-to-use image-generation prompt.

Preserve the scene type, property or place, location, building type, architectural style, surroundings, viewpoint, weather, season, time of day and selected details.

COMPULSORY BRAND YELLOW:
The exact approved colour is ${HOSTELLER_YELLOW}. Require at least two clearly visible physical exterior accents in this exact colour. Do not use mustard, gold, amber, ochre or any other yellow shade. Do not use a yellow filter.

NO VISIBLE BRANDING:
No logos, brand names, emblems, lettering, readable text, signage, branded boards, watermarks or invented symbols.

DESTINATION ACCURACY:
Use the destination-specific cues supplied in the brief. Keep the destination recognisable without adding unrelated landmarks, architecture or landscapes.

PHOTOGRAPHIC REALISM:
Use professional hospitality and travel editorial photography. Maintain realistic building proportions, architectural details, natural lighting, physical materials, perspective, reflections, shadows and environmental context.

Do not invent landmarks, building features or amenities that have not been specified.

Return one complete image-generation prompt only. Do not claim to generate the image itself if image-generation capability is unavailable.
`;
  }

  return "";
}

/* -------------------------------------------------------
   EXTERIOR PROMPT BUILDER
------------------------------------------------------- */

function buildExteriorPrompt(values) {
  const add = (label, value) =>
    value ? `${label}: ${value}.` : "";

  const isHostellerProperty =
    values.includesHostellerProperty === "Yes";

  const subjectName =
    values.propertyName ||
    (isHostellerProperty
      ? "The Hosteller property"
      : "the specified exterior location");

  const landscape = values.landscapeElements.join(", ");

  const people =
    values.peoplePresent === "None"
      ? "No people should be visible in the scene."
      : `People present: ${values.peoplePresent}${
          values.peopleGender &&
          values.peopleGender !== "Not specified"
            ? `, with ${values.peopleGender.toLowerCase()} gender presentation`
            : ""
        }.`;

  const activity =
    values.peoplePresent === "None"
      ? ""
      : add("Activity / arrival moment", values.activity);

  const photoDirection =
    values.photoDirection.trim() ||
    "Use natural, realistic hospitality and architectural editorial photography.";

  const destinationContext = buildDestinationContext(
    values.location,
    {
      scene: "exterior",
      peopleVisible: values.peoplePresent !== "None",
    }
  );

  const propertyBrief = [
    add(
      "Scene type",
      isHostellerProperty
        ? "Existing Hosteller property"
        : "Other exterior location"
    ),
    add("Property / place", subjectName),
    add("Location", values.location),

    destinationContext,

    add("Building type / facade", values.buildingType),
    add("Architecture style", values.architectureStyle),
    add("Viewpoint / framing", values.viewpoint),
    add("Surroundings", values.surroundings),
    add("Weather and sky conditions", values.weather),
    add("Season", values.season),
    add("Time and lighting conditions", values.timeOfDay),
    people,
    activity,
    add("Landscape and environmental elements", landscape),
    add("Specific architectural / scene details", values.specificDetails),
    add("Photo direction", photoDirection),
  ]
    .filter(Boolean)
    .join("\n");

  const visualDirection = `
PHOTOGRAPHIC STYLE

Create a professional hospitality and travel editorial photograph. Use vibrant but natural colours, clear lighting, crisp details, realistic materials, balanced contrast and believable shadows.

Show the complete environment clearly. Keep the building, landscape or place as the main subject. Use a natural foreground, middle-ground and background where appropriate.

COMPULSORY HOSTELLER YELLOW

Use the exact colour ${HOSTELLER_YELLOW} as the only yellow shade in the image. Include at least TWO clearly visible physical exterior accents in this exact colour. Suitable applications include doors, window frames, facade details, railings, outdoor seating, umbrellas, planters or other appropriate scene elements.

Do not use mustard, gold, amber, ochre, lemon yellow, orange-yellow or any other variation. Do not apply a yellow filter over the whole photograph.

NO VISIBLE BRANDING

Do not generate logos, brand names, emblems, signage, lettering, typography, readable text, branded boards, watermarks or invented symbols.

DESTINATION AUTHENTICITY

Use the destination-specific visual context in the scene brief to establish a believable sense of place. Do not combine unrelated regional features or force every destination cue into one frame.
`;

  const architectureRules = isHostellerProperty
    ? `
HOSTELLER PROPERTY ACCURACY

Show the selected Hosteller property as a real building in its actual destination.

When an actual exterior reference image is attached, treat it as the primary source of truth for the building.

Preserve its building identity, facade, entrance, windows, balconies, terraces, proportions, materials and visible architectural details.

Do not invent or redesign the property. Do not add unsupported amenities, extra floors, windows, balconies or entrances.

Destination context may inform the surrounding landscape, atmosphere and locally appropriate details. It must never override the actual building shown in the reference photograph.

If no reference image is attached, follow the written property details and do not pretend an unprovided reference image exists.
`
    : `
EXTERIOR LOCATION ACCURACY

Photograph the selected place or building, not a hostel unless one is specifically included in the brief.

The scene may be a restaurant, café, lakeside location, beach-facing property, viewpoint, street, palace, heritage building or another exterior setting.

Keep the selected place and its environment as the main subject. Do not insert an unrelated hostel or building.

Preserve believable architecture, landscape, scale, materials and destination context. Do not invent landmarks or unsupported features.

An optional reference image may guide the scene's general appearance, but do not reproduce unrelated property features.
`;

  if (values.aiModel === "chatgpt") {
    return `$imagegen

Create ONE completely new, photorealistic exterior photograph using the brief below. Generate the image now.

EXTERIOR SCENE
${propertyBrief}

PHOTOGRAPHIC STYLE
Professional hospitality and travel editorial photography. Use vibrant natural colour, clear lighting, crisp details, realistic materials, balanced contrast and believable shadows. Show the location and its surroundings clearly.

COMPULSORY BRAND YELLOW
Use the exact colour ${HOSTELLER_YELLOW} as the ONLY yellow shade. Include at least TWO clearly visible physical exterior accents in this exact yellow. Integrate them naturally into suitable elements such as doors, windows, facade details, railings, outdoor seating, umbrellas or planters. Do not use mustard, gold, amber, ochre or any other yellow shade. Do not apply a yellow filter.

SCENE ACCURACY
${architectureRules}

NO VISIBLE BRANDING
Do not show any logo, brand name, emblem, signage, lettering, readable text, branded boards, watermark or invented symbol.

Create one finished landscape photograph. Return the image itself, not a text description.`;
  }

  return [
    buildModelInstructions(values.aiModel),
    "EXTERIOR SCENE BRIEF",
    propertyBrief,
    visualDirection,
    architectureRules,
    "Create one finished exterior photograph that follows the brief. Preserve the selected place and do not introduce unrelated buildings or objects.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

/* -------------------------------------------------------
   MAIN EXTERIOR BUILDER
------------------------------------------------------- */

export default function ExteriorBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [referenceImage, setReferenceImage] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const prompt = useMemo(
    () => buildExteriorPrompt(values),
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
    values.surroundings &&
    values.viewpoint &&
    values.timeOfDay
  );

  const completedCount = [
    values.includesHostellerProperty,
    values.propertyName,
    values.location,
    values.buildingType,
    values.architectureStyle,
    values.surroundings,
    values.viewpoint,
    values.timeOfDay,
    values.weather,
    values.season,
    values.peoplePresent,
    values.peopleGender,
    values.activity,
    values.landscapeElements.length,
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
      }, 2400);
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
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to categories
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>
          <strong>Exterior</strong>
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
              <Buildings size={15} />
              PHOTOGRAPHY CATEGORY / 01
            </div>

            <h1>Exterior photography</h1>

            <p>
              Capture a hostel property, a building or an outdoor
              destination in its real surroundings.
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
            <strong>{completedCount} / 15 fields</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min((completedCount / 15) * 100, 100)}%`,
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
                    First, identify whether the image should show an
                    existing Hosteller property or another exterior scene.
                  </p>
                </div>
              </div>

              <div className="conditional-panel">
                <div className="conditional-copy">
                  <strong>
                    Will this image include a property from The Hosteller?
                    <span className="required-mark">*</span>
                  </strong>

                  <span>
                    Choose Yes when the image should accurately represent
                    an existing Hosteller property. Choose No for a
                    destination, landscape or another exterior location.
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
                      description="Upload an actual photograph of the Hosteller property's exterior. Use a photo of the exact building you want to represent. This helps preserve its real facade, entrance, windows, balconies, proportions and materials. This upload is optional."
                    />
                  </div>
                )}
              </div>

              <div className="form-grid" style={{ marginTop: "20px" }}>
                <TextField
                  label="Property / place name"
                  value={values.propertyName}
                  onChange={(v) => updateValue("propertyName", v)}
                  placeholder={
                    isHostellerProperty
                      ? "e.g. The Hosteller Manali"
                      : "e.g. Lake Pichola, Udaipur"
                  }
                />

                <TextField
                  label="Location"
                  value={values.location}
                  onChange={(v) => updateValue("location", v)}
                  placeholder="e.g. Udaipur, Rajasthan, India"
                  required
                  hint="Include city, region and country. Destination cues are generated from this field."
                />

                <SelectField
                  label="Surroundings"
                  value={values.surroundings}
                  options={options.surroundings}
                  onChange={(v) => updateValue("surroundings", v)}
                  required
                />
              </div>
            </section>

            {/* SECTION 02 — BUILDING & ARCHITECTURE */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>

                <div>
                  <h2>Building & architecture</h2>
                  <p>
                    Define the building type and architectural character.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Building type / facade"
                  value={values.buildingType}
                  options={options.buildingType}
                  onChange={(v) => updateValue("buildingType", v)}
                />

                <SelectField
                  label="Architecture style"
                  value={values.architectureStyle}
                  options={options.architectureStyle}
                  onChange={(v) => updateValue("architectureStyle", v)}
                />
              </div>
            </section>

            {/* SECTION 03 — VIEWPOINT */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>

                <div>
                  <h2>Viewpoint & framing</h2>
                  <p>
                    Choose how the property or location should be photographed.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Viewpoint / framing"
                  value={values.viewpoint}
                  options={options.viewpoint}
                  onChange={(v) => updateValue("viewpoint", v)}
                  required
                />
              </div>
            </section>

            {/* SECTION 04 — WEATHER & LIGHT */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">04</span>

                <div>
                  <h2>Weather & lighting</h2>
                  <p>
                    Set the environmental and lighting conditions.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Weather & sky"
                  value={values.weather}
                  options={options.weather}
                  onChange={(v) => updateValue("weather", v)}
                />

                <SelectField
                  label="Season"
                  value={values.season}
                  options={options.season}
                  onChange={(v) => updateValue("season", v)}
                />

                <SelectField
                  label="Time of day"
                  value={values.timeOfDay}
                  options={options.timeOfDay}
                  onChange={(v) => updateValue("timeOfDay", v)}
                  required
                />
              </div>
            </section>

            {/* SECTION 05 — PEOPLE & ARRIVAL */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">05</span>

                <div>
                  <h2>People & activity</h2>
                  <p>
                    Define the human activity around the location.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="People present"
                  value={values.peoplePresent}
                  options={options.peoplePresent}
                  onChange={(v) => {
                    updateValue("peoplePresent", v);

                    if (v === "None") {
                      updateValue("peopleGender", "");
                      updateValue("activity", "");
                    }
                  }}
                />

                {values.peoplePresent !== "None" && (
                  <>
                    <SelectField
                      label="Gender presentation"
                      value={values.peopleGender}
                      options={options.peopleGender}
                      onChange={(v) => updateValue("peopleGender", v)}
                      hint="Specify only when relevant."
                    />

                    <TextField
                      label="Activity / arrival moment"
                      value={values.activity}
                      onChange={(v) => updateValue("activity", v)}
                      placeholder="e.g. Guests checking in, walking in, socialising outside..."
                      hint="Describe what people are doing around the property."
                    />
                  </>
                )}
              </div>
            </section>

            {/* SECTION 06 — LANDSCAPE & DETAILS */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">06</span>

                <div>
                  <h2>Landscape & details</h2>
                  <p>
                    Add environmental elements and distinctive features.
                  </p>
                </div>
              </div>

              <div className="form-grid single-column">
                <MultiSelectField
                  label="Landscape & environmental elements"
                  values={values.landscapeElements}
                  options={options.landscapeElements}
                  onChange={(v) => updateValue("landscapeElements", v)}
                  hint="Select elements that genuinely exist around the location."
                />

                <TextField
                  label="Specific architectural / scene details"
                  value={values.specificDetails}
                  onChange={(v) => updateValue("specificDetails", v)}
                  placeholder="e.g. Rooftop, balconies, outdoor seating, facade materials, lake view..."
                  multiline
                  hint="Mention exact features you want the image to highlight."
                />
              </div>
            </section>

            {/* SECTION 07 — PHOTO DIRECTION */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">07</span>

                <div>
                  <h2>Photo direction</h2>
                  <p>
                    Add any additional photography instructions.
                  </p>
                </div>
              </div>

              <div className="form-grid single-column">
                <TextField
                  label="Photo direction / image type"
                  value={values.photoDirection}
                  onChange={(v) => updateValue("photoDirection", v)}
                  placeholder="e.g. Wide editorial photograph, natural candid travel photography..."
                  hint="Optional. Leave blank to use the default photographic direction."
                />
              </div>
            </section>

            {/* SECTION 08 — AI MODEL */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">08</span>

                <div>
                  <h2>AI model</h2>
                  <p>
                    Choose which platform this prompt is intended for.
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
                  Prompt instructions adapt to the selected model.
                  Brand requirements remain fixed.
                </span>
              </div>
            </section>

            {/* GENERIC REFERENCE IMAGE — WHEN NO IS SELECTED */}

            {!isHostellerProperty && (
              <ReferenceImageUpload
                file={referenceImage}
                onChange={setReferenceImage}
                description="Upload an optional inspiration or reference photo for the exterior scene. It can guide the general landscape, architecture, atmosphere or composition. It does not need to be an actual Hosteller property."
              />
            )}

            {/* FORM FOOTER */}

            <div className="form-footer">
              <button className="reset-button" onClick={resetForm}>
                <ArrowCounterClockwise size={15} />
                Reset form
              </button>

              <span>
                <Info size={14} />
                Fields marked * are required.
              </span>
            </div>
          </div>

          {/* RIGHT: LIVE PROMPT */}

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
                Your prompt updates automatically as you fill in the form.
                Destination-specific details are added from the location.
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
                    ? "When an actual Hosteller property is selected, attach its exterior reference photo to help preserve the real building. The upload is optional."
                    : "This is a general exterior scene. An optional inspiration image can guide its appearance. Copy the image first, then copy the prompt."}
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
                <strong>Brand & photo guardrails</strong>
              </div>

              <ul>
                <li>Use the exact yellow #FFE700.</li>
                <li>Include at least two visible yellow accents.</li>
                <li>Do not use alternative yellow or gold shades.</li>
                <li>Preserve real architecture and surroundings.</li>
                <li>No logos, brand names or readable signage.</li>
                <li>Use destination details only where they are realistic.</li>
              </ul>
            </div>

            <div className="prompt-note">
              <Info size={15} />
              <p>
                {isHostellerProperty
                  ? "The uploaded property photo takes priority over generic destination architecture cues."
                  : "The entered location guides the destination character without forcing unrelated landmarks or buildings into the scene."}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
