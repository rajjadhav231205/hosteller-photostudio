
/* =========================================================
   THE HOSTELLER — PHOTOGRAPHY COLOUR DIRECTION
   Shared by ExteriorBuilder and InteriorBuilder
========================================================= */

export const BRAND_COLORS = {
  yellow: "#FFE700",
  dayBlue: "#0183E0",
  nightBlue: "#01396B",
  ink: "#181818",
  cream: "#FAFAEF",
};

export const BRAND_COLOURS = BRAND_COLORS;

/* =========================================================
   NORMALISE INPUT
========================================================= */

function normalise(value) {
  return String(value ?? "").trim().toLowerCase();
}

function resolveOptions(input = {}, extra = {}) {
  const options =
    typeof input === "string"
      ? { location: input, ...extra }
      : { ...(input || {}), ...extra };

  return {
    location:
      options.location ||
      options.destination ||
      options.place ||
      options.property ||
      "",

    time:
      options.timeOfDay ||
      options.time ||
      options.lighting ||
      "",

    weather: options.weather || "",

    category:
      options.category ||
      options.mode ||
      options.type ||
      "exterior",

    filter:
      options.photographicFilter ||
      options.photoFilter ||
      options.filter ||
      "Natural / Original",

    referenceImage:
      options.referenceImage ||
      options.hasReferenceImage ||
      options.referenceImageUploaded ||
      false,

    propertyIncluded:
      options.propertyIncluded ??
      options.includesHosteller ??
      options.isHostellerProperty ??
      options.hostellerProperty ??
      false,
  };
}

/* =========================================================
   FILTER IDENTIFICATION
========================================================= */

function getFilterType(value) {
  const filter = normalise(value);

  if (
    /black.*white|b&w|monochrome|grayscale|greyscale/.test(filter)
  ) {
    return "monochrome";
  }

  if (/golden|vintage/.test(filter)) {
    return "golden";
  }

  if (/flash/.test(filter)) {
    return "flash";
  }

  return "natural";
}

/* =========================================================
   TIME OF DAY
========================================================= */

function getTimeType(value) {
  const time = normalise(value);

  if (/blue hour|night|after dark|midnight/.test(time)) {
    return "night";
  }

  if (/golden hour|sunset|evening|dusk/.test(time)) {
    return "evening";
  }

  if (/sunrise|early morning|dawn/.test(time)) {
    return "sunrise";
  }

  return "day";
}

/* =========================================================
   DESTINATION COLOUR CONTEXT
========================================================= */

function getDestinationDirection(location, category) {
  const place = normalise(location);
  const interior = normalise(category).includes("interior");

  if (/udaipur|mewar/.test(place)) {
    return interior
      ? "Use authentic Mewari materials, pale stone, natural timber and subtle local textiles."
      : "Use authentic Mewari character, pale stone, lakes, ghats and Aravalli hills where relevant.";
  }

  if (/goa|anjuna|vagator|palolem|arambol|panjim/.test(place)) {
    return interior
      ? "Use airy coastal materials, natural timber, cane and laterite where appropriate."
      : "Use authentic Goan coastal colours, coconut palms, sand, laterite and tropical surroundings where relevant.";
  }

  if (/munnar|wayanad|thekkady/.test(place)) {
    return "Use authentic Western Ghats greenery, mountain landscapes, mist and plantations where relevant.";
  }

  if (/kerala|varkala|kochi|alleppey|alappuzha/.test(place)) {
    return interior
      ? "Use natural timber, cane, earthy materials and subtle Kerala architectural character."
      : "Use authentic Kerala tropical greenery, coconut palms, coastal colours and natural landscapes where relevant.";
  }

  if (/leh|ladakh|nubra/.test(place)) {
    return "Use authentic Himalayan earth tones, dry mountain landscapes, natural stone and clear atmospheric detail.";
  }

  if (/manali|kasol|chakrata|jibhi|himachal|mussoorie/.test(place)) {
    return "Use authentic Himalayan vegetation, natural mountain colours, timber and stone where relevant.";
  }

  if (/jaisalmer|jodhpur|jaipur|pushkar|rajasthan/.test(place)) {
    return "Use authentic regional stone, earthy desert colours and local materials where relevant.";
  }

  return "";
}

/* =========================================================
   BRAND YELLOW
========================================================= */

function getYellowDirection(options, compact = false) {
  const filter = getFilterType(options.filter);
  const interior = normalise(options.category).includes("interior");

  if (options.referenceImage) {
    return compact
      ? "Preserve all existing colours and yellow accents. Do not recolour the reference."
      : "Preserve the reference image's original colours, including existing Hosteller yellow accents. Do not repaint, replace or recolour architecture, furniture, signs or objects.";
  }

  if (filter === "monochrome") {
    return "Use exactly two small, physically plausible #FFE700 selective-colour accents. Everything else must remain neutral monochrome.";
  }

  if (compact) {
    return interior
      ? "Include two natural #FFE700 interior accents."
      : "Include two natural #FFE700 accents through clothing, accessories or existing scene objects.";
  }

  if (interior) {
    return [
      "Include at least two clearly visible Hosteller yellow (#FFE700) interior accents.",
      "Integrate yellow naturally through furniture, cushions, textiles, accessories or existing architectural details.",
      "Yellow must remain recognisable and must not become mustard, beige, orange or gold.",
      "Do not apply a yellow colour cast across the entire image.",
    ].join(" ");
  }

  return [
    "Include at least two clearly visible, physically plausible #FFE700 accents.",
    "Integrate yellow naturally through clothing, backpacks, travel accessories or appropriate existing objects.",
    "Do not introduce unrelated structures or artificial branding merely to add yellow.",
    "Yellow must remain distinct from golden sunlight and warm lighting.",
  ].join(" ");
}

/* =========================================================
   SKY AND SECONDARY BLUE
========================================================= */

function getSkyDirection(options, compact = false) {
  const filter = getFilterType(options.filter);
  const time = getTimeType(options.time);
  const weather = normalise(options.weather);
  const interior = normalise(options.category).includes("interior");

  if (options.referenceImage) {
    return "Preserve the original sky, weather, lighting and exposure.";
  }

  if (filter === "monochrome") {
    return "Sky and surroundings must remain neutral monochrome. No blue tint.";
  }

  const prefix = interior
    ? "If an existing window or outdoor view is visible, "
    : "";

  if (time === "night") {
    return compact
      ? `${prefix}use deep blue #01396B sky with natural dark detail.`
      : `${prefix}use a deep, visibly blue sky inspired by #01396B. Maintain realistic night exposure, natural dark detail and warm practical lights. Avoid completely black skies or artificial blue colour casts.`;
  }

  if (time === "evening") {
    return compact
      ? `${prefix}use natural warm horizon light and deep blue evening tones.`
      : `${prefix}use a natural evening sky with warm horizon light transitioning into deep blue inspired by #01396B. Preserve realistic atmospheric gradients.`;
  }

  if (time === "sunrise") {
    return `${prefix}use soft morning light with subtle warm highlights and natural sky gradients.`;
  }

  if (/cloud|rain|fog|mist|overcast|snow/.test(weather)) {
    return `${prefix}preserve the selected weather with realistic atmospheric colours. Do not force a clear blue sky.`;
  }

  return compact
    ? `${prefix}use natural clear sky blue inspired by #0183E0.`
    : `${prefix}use a clear, vibrant natural sky inspired by #0183E0, with realistic atmospheric gradients and clouds where appropriate. Blue must remain environmental rather than a full-image colour filter.`;
}

/* =========================================================
   PHOTOGRAPHIC FILTERS
========================================================= */

function getFilterDirection(value, compact = false) {
  const filter = getFilterType(value);

  if (filter === "golden") {
    return compact
      ? "Golden Vintage: honey-amber highlights, soft glow, gently lifted shadows and subtle 35mm grain. Preserve natural colours."
      : [
          "GOLDEN VINTAGE FILTER:",
          "Apply sun-kissed golden highlights, warm honey-amber midtones and gently lifted shadows.",
          "Use soft highlight glow, smooth tonal transitions and subtle organic 35mm film grain.",
          "Maintain clear photographic detail and realistic skin tones.",
          "Respect the selected time of day.",
          "Golden lighting must not replace actual #FFE700 accents.",
          "Avoid sepia, excessive orange, heavy grain, blur and artificial lens flare.",
        ].join(" ");
  }

  if (filter === "monochrome") {
    return compact
      ? "B&W Grain: neutral monochrome, charcoal blacks, silver highlights and fine 35mm grain. Exactly two yellow accents. No sepia."
      : [
          "BLACK & WHITE GRAIN FILTER:",
          "Use neutral monochrome with charcoal blacks, soft silver highlights and balanced grayscale midtones.",
          "Apply subtle fine organic 35mm film grain.",
          "Maintain crisp editorial detail and smooth tonal transitions.",
          "Retain exactly two small #FFE700 selective-colour accents in newly generated scenes.",
          "No blue, sepia, brown tint, scratches, heavy grain or artificial ageing.",
        ].join(" ");
  }

  if (filter === "flash") {
    return compact
      ? "Direct Flash: candid on-camera flash, crisp foreground, realistic skin, natural shadows and subtle film grain."
      : [
          "DIRECT FLASH FILTER:",
          "Use authentic direct on-camera flash photography inspired by candid travel and nightlife editorials.",
          "Create crisp foreground illumination, realistic flash falloff and defined natural shadows.",
          "Maintain accurate skin tones, natural expressions and realistic material reflections.",
          "Use subtle film grain and preserve environmental colours.",
          "Avoid blown highlights, excessive contrast, waxy skin and artificial studio lighting.",
        ].join(" ");
  }

  return compact
    ? "Natural photography: realistic colours, balanced exposure and crisp editorial detail."
    : [
        "NATURAL / ORIGINAL FILTER:",
        "Preserve realistic colours, natural skin tones and balanced exposure.",
        "Maintain clear photographic detail, natural contrast and believable lighting.",
        "Avoid stylised colour grading, artificial haze and excessive saturation.",
      ].join(" ");
}

/* =========================================================
   REFERENCE IMAGE PROTECTION
========================================================= */

function getReferenceDirection(options, compact = false) {
  if (!options.referenceImage) {
    return compact
      ? "Show the requested scene. Do not invent unrelated properties or landmarks."
      : "Generate the requested location and scene accurately. Do not insert unrelated hostels, fabricated landmarks, unnecessary signs or invented architectural features.";
  }

  return compact
    ? "Edit the reference, do not recreate it. Preserve exact composition, crop, perspective, architecture, objects, signs, #GETUPGO, colours, brightness and lighting. Only make requested changes."
    : [
        "EDIT THE ORIGINAL REFERENCE IMAGE. DO NOT RECREATE IT.",
        "Preserve the complete original composition, crop, camera angle and perspective.",
        "Preserve all architecture, layout, materials, furniture, objects, vegetation and surroundings.",
        "Preserve original colours, exposure, brightness, lighting, shadows, sky and weather.",
        "Keep all existing signs, lettering, logos and symbols exactly as shown, especially #GETUPGO.",
        "Never erase, replace, rewrite, cover or obscure existing signage.",
        "Only introduce the specifically requested changes.",
        "Do not redesign, relocate or remove existing objects.",
      ].join(" ");
}

/* =========================================================
   PEOPLE AND PHOTOGRAPHIC REALISM
========================================================= */

function getPeopleDirection(compact = false) {
  return compact
    ? "People: clear faces, natural expressions, realistic skin, anatomy, scale, lighting and shadows. Show genuine candid interaction."
    : [
        "People must appear naturally integrated into the environment.",
        "Use accurate human scale, anatomy, perspective, lighting and contact shadows.",
        "Faces must be clear, detailed and recognisable.",
        "Show genuine expressions, candid movement and meaningful interaction.",
        "Preserve realistic skin textures, clothing and hands.",
        "Avoid blurry faces, waxy skin, duplicated people, distorted anatomy and artificial poses.",
      ].join(" ");
}

/* =========================================================
   MAIN EXPORT — DETAILED COLOUR DIRECTION
========================================================= */

export function buildBrandColorDirection(input = {}, extra = {}) {
  const options = resolveOptions(input, extra);

  const interior = normalise(options.category).includes("interior");

  const sections = [];

  sections.push(
    "THE HOSTELLER — PHOTOGRAPHIC COLOUR DIRECTION"
  );

  if (options.referenceImage) {
    sections.push(
      getReferenceDirection(options)
    );

    sections.push(
      getYellowDirection(options)
    );

    sections.push(
      "Reference preservation takes priority over colour grading, filters and destination styling."
    );
  } else {
    const destination = getDestinationDirection(
      options.location,
      options.category
    );

    if (destination) {
      sections.push(destination);
    }

    if (interior) {
      sections.push(
        "Use rich natural timber, warm earthy neutrals, realistic textures and balanced golden highlights where appropriate."
      );

      sections.push(
        "Maintain accurate furniture construction, room geometry, circulation space and realistic interior proportions."
      );
    }

    sections.push(
      getYellowDirection(options)
    );

    sections.push(
      getSkyDirection(options)
    );

    sections.push(
      getFilterDirection(options.filter)
    );

    sections.push(
      getReferenceDirection(options)
    );
  }

  sections.push(
    getPeopleDirection()
  );

  sections.push(
    "Professional travel editorial photography. Crisp detail, realistic materials, balanced exposure and believable light."
  );

  sections.push(
    "Never apply a global blue or yellow colour cast. Avoid artificial haze, dull grading and unnecessary loss of detail."
  );

  return sections.filter(Boolean).join("\n\n");
}

/* =========================================================
   COMPACT EXPORT — CHATGPT
   Required by both ExteriorBuilder and InteriorBuilder
========================================================= */

export function buildCompactChatGPTVisualContext(
  input = {},
  extra = {}
) {
  const options = resolveOptions(input, extra);

  const sections = [];

  if (options.referenceImage) {
    sections.push(
      getReferenceDirection(options, true)
    );

    sections.push(
      getYellowDirection(options, true)
    );

    sections.push(
      getPeopleDirection(true)
    );

    sections.push(
      "Crisp professional editorial photography. No dull grading, artificial haze or global colour tint."
    );
  } else {
    const destination = getDestinationDirection(
      options.location,
      options.category
    );

    if (destination) {
      sections.push(destination);
    }

    if (normalise(options.category).includes("interior")) {
      sections.push(
        "Natural timber, earthy neutrals and realistic interior geometry."
      );
    }

    sections.push(
      getYellowDirection(options, true)
    );

    sections.push(
      getSkyDirection(options, true)
    );

    sections.push(
      getFilterDirection(options.filter, true)
    );

    sections.push(
      getPeopleDirection(true)
    );

    sections.push(
      getReferenceDirection(options, true)
    );

    sections.push(
      "Crisp editorial detail. No artificial haze or global colour tint."
    );
  }

  return sections.filter(Boolean).join(" ");
}

/* =========================================================
   DEFAULT EXPORT
========================================================= */

export default buildBrandColorDirection;
