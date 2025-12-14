import PptxGenJs from "pptxgenjs"

interface Slide {
  layout: string
  title: string
  type?: string
  content?: string[]
  speaker_notes?: string
}

interface SlideData {
  title: string
  imagequery?: string
  slides: Slide[]
}

interface GeneratePPTXOptions {
  slideData: SlideData
  theme?: "modern" | "gradient" | "leaves" | "medical" | "vintage"
  fileName?: string
}

// Theme configurations
const themeConfigs = {
  modern: {
    primaryColor: "2563EB", // Blue
    accentColor: "0891B2", // Cyan
    backgroundColor: "FFFFFF",
    textColor: "1F2937",
  },
  gradient: {
    primaryColor: "7C3AED", // Purple
    accentColor: "EC4899", // Pink
    backgroundColor: "F3F4F6",
    textColor: "1F2937",
  },
  leaves: {
    primaryColor: "059669", // Green
    accentColor: "10B981", // Emerald
    backgroundColor: "F0FDF4",
    textColor: "1F2937",
  },
  medical: {
    primaryColor: "DC2626", // Red
    accentColor: "0369A1", // Sky Blue
    backgroundColor: "FFFFFF",
    textColor: "1F2937",
  },
  vintage: {
    primaryColor: "92400E", // Brown
    accentColor: "B45309", // Amber
    backgroundColor: "FFFBEB",
    textColor: "1F2937",
  },
}

export async function generatePPTX({
  slideData,
  theme = "modern",
  fileName = "presentation.pptx",
}: GeneratePPTXOptions): Promise<void> {
  const prs = new PptxGenJs()
  const themeConfig = themeConfigs[theme]

  // Set presentation properties
  prs.defineLayout({
    name: "TITLE",
    width: 10,
    height: 7.5,
  })
  prs.defineLayout({
    name: "BODY",
    width: 10,
    height: 7.5,
  })

  // Set slide dimensions (16:9)
  prs.defineLayout({
    name: "BLANK",
    width: 10,
    height: 7.5,
  })
  prs.defineLayout({
    name: "TITLE_SLIDE",
    width: 10,
    height: 7.5,
  })

  // Add slides
  slideData.slides.forEach((slide) => {
    if (slide.layout === "TITLE") {
      addTitleSlide(prs, slide, themeConfig)
    } else if (slide.layout === "BODY") {
      addBodySlide(prs, slide, themeConfig)
    }
  })

  // Save the presentation
  await prs.writeFile({ fileName })
}

function addTitleSlide(
  prs: PptxGenJs,
  slide: Slide,
  themeConfig: (typeof themeConfigs)[keyof typeof themeConfigs],
) {
  const slidePage = prs.addSlide()

  // Add background
  slidePage.background = { color: themeConfig.backgroundColor }

  // Add accent bar
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0,
    y: 0,
    w: "100%",
    h: 1.5,
    fill: { color: themeConfig.primaryColor },
    line: { type: "none" },
  })

  // Add title
  slidePage.addText(slide.title, {
    x: 0.5,
    y: 2.5,
    w: 9,
    h: 2,
    fontSize: 54,
    bold: true,
    color: themeConfig.textColor,
    align: "left",
    valign: "middle",
    fontFace: "Arial",
  })

  // Add speaker notes
  if (slide.speaker_notes) {
    slidePage.addNotes(slide.speaker_notes)
  }
}

function addBodySlide(
  prs: PptxGenJs,
  slide: Slide,
  themeConfig: (typeof themeConfigs)[keyof typeof themeConfigs],
) {
  const slidePage = prs.addSlide()

  // Add background
  slidePage.background = { color: themeConfig.backgroundColor }

  // Add header accent bar
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0,
    y: 0,
    w: "100%",
    h: 0.3,
    fill: { color: themeConfig.primaryColor },
    line: { type: "none" },
  })

  // Add title
  slidePage.addText(slide.title, {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: themeConfig.primaryColor,
    align: "left",
    valign: "top",
    fontFace: "Arial",
  })

  // Add content
  if (slide.content && slide.content.length > 0) {
    if (slide.type === "BULLETS") {
      addBulletContent(slidePage, slide.content, themeConfig)
    } else if (slide.type === "PARAGRAPHS") {
      addParagraphContent(slidePage, slide.content, themeConfig)
    }
  }

  // Add speaker notes
  if (slide.speaker_notes) {
    slidePage.addNotes(slide.speaker_notes)
  }
}

function addBulletContent(
  slide: any,
  content: string[],
  themeConfig: (typeof themeConfigs)[keyof typeof themeConfigs],
) {
  let yPos = 1.6

  content.forEach((item) => {
    slide.addText(item, {
      x: 0.8,
      y: yPos,
      w: 8.7,
      h: 0.6,
      fontSize: 18,
      color: themeConfig.textColor,
      align: "left",
      valign: "top",
      fontFace: "Arial",
      bullet: true,
      lineSpacing: 28,
    })
    yPos += 0.8
  })
}

function addParagraphContent(
  slide: any,
  content: string[],
  themeConfig: (typeof themeConfigs)[keyof typeof themeConfigs],
) {
  let yPos = 1.6

  content.forEach((paragraph) => {
    slide.addText(paragraph, {
      x: 0.8,
      y: yPos,
      w: 8.7,
      h: "auto",
      fontSize: 18,
      color: themeConfig.textColor,
      align: "left",
      valign: "top",
      fontFace: "Arial",
      lineSpacing: 24,
      wrap: true,
    })
    yPos += 1.2
  })
}
