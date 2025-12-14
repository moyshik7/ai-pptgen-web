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
  theme?: "modern" | "gradient" | "pastel" | "dark" | "pink" | "leaves" | "medical" | "vintage"
  fileName?: string
}

// Enhanced theme configurations
const themeConfigs = {
  modern: {
    primaryColor: "2563EB", // Blue
    accentColor: "0891B2", // Cyan
    backgroundColor: "FFFFFF",
    secondaryBg: "F0F9FF",
    textColor: "0F172A",
    lightText: "64748B",
    fontFamily: "Calibri",
  },
  gradient: {
    primaryColor: "8B5CF6", // Purple
    accentColor: "EC4899", // Pink
    backgroundColor: "FFFFFF",
    secondaryBg: "FAF5FF",
    textColor: "4C1D95",
    lightText: "9F1239",
    fontFamily: "Calibri",
  },
  pastel: {
    primaryColor: "F472B6", // Pastel Pink
    accentColor: "86EFAC", // Pastel Green
    backgroundColor: "FFFAF0",
    secondaryBg: "FEF3C7",
    textColor: "78350F",
    lightText: "92400E",
    fontFamily: "Calibri",
  },
  dark: {
    primaryColor: "60A5FA", // Light Blue
    accentColor: "A78BFA", // Light Purple
    backgroundColor: "1F2937",
    secondaryBg: "111827",
    textColor: "F3F4F6",
    lightText: "D1D5DB",
    fontFamily: "Calibri",
  },
  pink: {
    primaryColor: "EC4899", // Pink
    accentColor: "F43F5E", // Rose
    backgroundColor: "FFF5F7",
    secondaryBg: "FCE7F3",
    textColor: "831843",
    lightText: "BE185D",
    fontFamily: "Calibri",
  },
  leaves: {
    primaryColor: "059669", // Green
    accentColor: "10B981", // Emerald
    backgroundColor: "F0FDF4",
    secondaryBg: "DCFCE7",
    textColor: "065F46",
    lightText: "047857",
    fontFamily: "Calibri",
  },
  medical: {
    primaryColor: "DC2626", // Red
    accentColor: "0369A1", // Sky Blue
    backgroundColor: "FFFFFF",
    secondaryBg: "FEE2E2",
    textColor: "7F1D1D",
    lightText: "1E40AF",
    fontFamily: "Calibri",
  },
  vintage: {
    primaryColor: "B45309", // Amber
    accentColor: "92400E", // Brown
    backgroundColor: "FFFBEB",
    secondaryBg: "FEF3C7",
    textColor: "451A03",
    lightText: "78350F",
    fontFamily: "Calibri",
  },
} as const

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
  slideData.slides.forEach((slide, index) => {
    if (index === 0 || slide.layout === "TITLE") {
      addTitleSlide(prs, slide, themeConfig)
    } else {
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

  // Left accent bar (vertical)
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.4,
    h: 7.5,
    fill: { color: themeConfig.primaryColor },
    line: { type: "none" },
  })

  // Decorative circles (top right)
  slidePage.addShape(prs.ShapeType.ellipse, {
    x: 8.5,
    y: 0.3,
    w: 1.3,
    h: 1.3,
    fill: { color: themeConfig.accentColor, transparency: 30 },
    line: { type: "none" },
  })

  slidePage.addShape(prs.ShapeType.ellipse, {
    x: 9.1,
    y: 0.8,
    w: 0.9,
    h: 0.9,
    fill: { color: themeConfig.primaryColor, transparency: 40 },
    line: { type: "none" },
  })

  // Rotated square accent (bottom right)
  slidePage.addShape(prs.ShapeType.rect, {
    x: 8.7,
    y: 6.1,
    w: 1.1,
    h: 1.1,
    fill: { color: themeConfig.accentColor, transparency: 35 },
    line: { type: "none" },
    rotate: 45,
  })

  // Bottom accent bar
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0,
    y: 7.2,
    w: 10,
    h: 0.3,
    fill: { color: themeConfig.accentColor },
    line: { type: "none" },
  })

  // Add title with better styling
  slidePage.addText(slide.title, {
    x: 0.8,
    y: 2.8,
    w: 8.5,
    h: 2.2,
    fontSize: 54,
    bold: true,
    color: themeConfig.textColor,
    align: "left",
    valign: "middle",
    fontFace: "Arial",
    wrap: true,
  })

  // Add decorative underline for title
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0.8,
    y: 5.2,
    w: 2.2,
    h: 0.08,
    fill: { color: themeConfig.primaryColor },
    line: { type: "none" },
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

  // Left accent bar (vertical)
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.25,
    h: 7.5,
    fill: { color: themeConfig.primaryColor },
    line: { type: "none" },
  })

  // Top accent bar
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0.25,
    y: 0,
    w: 9.75,
    h: 0.08,
    fill: { color: themeConfig.accentColor },
    line: { type: "none" },
  })

  // Small decorative circle (top right)
  slidePage.addShape(prs.ShapeType.ellipse, {
    x: 9.3,
    y: 0.2,
    w: 0.5,
    h: 0.5,
    fill: { color: themeConfig.primaryColor, transparency: 40 },
    line: { type: "none" },
  })

  // Add title
  slidePage.addText(slide.title, {
    x: 0.5,
    y: 0.35,
    w: 8.8,
    h: 0.7,
    fontSize: 36,
    bold: true,
    color: themeConfig.textColor,
    align: "left",
    valign: "top",
    fontFace: "Arial",
  })

  // Title underline accent
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0.5,
    y: 1.1,
    w: 1.5,
    h: 0.06,
    fill: { color: themeConfig.primaryColor },
    line: { type: "none" },
  })

  // Content background box
  slidePage.addShape(prs.ShapeType.rect, {
    x: 0.45,
    y: 1.35,
    w: 9.1,
    h: 5.8,
    fill: { color: themeConfig.secondaryBg },
    line: { type: "none" },
  })

  // Add content
  if (slide.content && slide.content.length > 0) {
    if (slide.type === "BULLETS") {
      addBulletContent(prs, slidePage, slide.content, themeConfig)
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
  prs: PptxGenJs,
  slide: any,
  content: string[],
  themeConfig: (typeof themeConfigs)[keyof typeof themeConfigs],
) {
  let yPos = 1.65

  content.forEach((item) => {
    // Bullet circle indicator
    slide.addShape(prs.ShapeType.ellipse, {
      x: 0.75,
      y: yPos + 0.15,
      w: 0.15,
      h: 0.15,
      fill: { color: themeConfig.primaryColor },
      line: { type: "none" },
    })

    // Bullet text
    slide.addText(item, {
      x: 1.1,
      y: yPos,
      w: 8.2,
      h: 0.55,
      fontSize: 18,
      color: themeConfig.textColor,
      align: "left",
      valign: "top",
      fontFace: "Arial",
      wrap: true,
    })
    yPos += 0.85
  })
}

function addParagraphContent(
  slide: any,
  content: string[],
  themeConfig: (typeof themeConfigs)[keyof typeof themeConfigs],
) {
  let yPos = 1.65

  content.forEach((paragraph) => {
    slide.addText(paragraph, {
      x: 0.75,
      y: yPos,
      w: 8.5,
      h: "auto",
      fontSize: 18,
      color: themeConfig.textColor,
      align: "left",
      valign: "top",
      fontFace: "Arial",
      wrap: true,
    })
    yPos += 1.0
  })
}

export async function generatePDF(options: GeneratePPTXOptions): Promise<void> {
  const {
    slideData,
    theme = "modern",
    fileName = "presentation.pdf",
  } = options

  try {
    // Dynamically import jsPDF
    const { jsPDF } = await import("jspdf")
    const html2canvas = (await import("html2canvas")).default

    const themeConfig = themeConfigs[theme]
    const bgColor = `#${themeConfig.backgroundColor}`
    const textColor = `#${themeConfig.textColor}`

    // Create PDF document (landscape orientation)
    const pdf = new jsPDF("l", "mm", "a4") as any

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    // Add each slide to the PDF
    for (let i = 0; i < slideData.slides.length; i++) {
      const slide = slideData.slides[i]

      // Create an iframe to completely isolate from page styles
      const iframe = document.createElement("iframe")
      iframe.style.position = "absolute"
      iframe.style.left = "-9999px"
      iframe.style.width = "1200px"
      iframe.style.height = "900px"
      iframe.style.border = "none"
      document.body.appendChild(iframe)

      // Write content to iframe
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document
      if (!iframeDoc) throw new Error("Cannot access iframe document")

      // Create HTML content with complete styling isolation
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              background-color: ${bgColor};
              color: ${textColor};
              font-family: Arial, sans-serif;
              width: 1200px;
              height: 900px;
              padding: 60px;
              display: flex;
              flex-direction: column;
            }
            h1 {
              font-size: 48px;
              font-weight: bold;
              margin: 0 0 30px 0;
              color: ${textColor};
            }
            .content {
              flex: 1;
              font-size: 18px;
              line-height: 1.8;
            }
            p {
              margin: 15px 0;
              padding-left: 20px;
              color: ${textColor};
            }
          </style>
        </head>
        <body>
          <h1>${slide.title}</h1>
          <div class="content">
            ${
              slide.content
                ?.map((item) => `<p>• ${item}</p>`)
                .join("") || ""
            }
          </div>
        </body>
        </html>
      `

      iframeDoc.open()
      iframeDoc.write(htmlContent)
      iframeDoc.close()

      // Wait for content to render
      await new Promise((resolve) => {
        setTimeout(() => {
          const body = iframeDoc.body
          if (body) {
            html2canvas(body, {
              scale: 2,
              backgroundColor: bgColor,
              useCORS: true,
              allowTaint: true,
              logging: false,
              windowHeight: 900,
              windowWidth: 1200,
            } as any).then((canvas) => {
              const imgData = canvas.toDataURL("image/png")
              const imgWidth = pageWidth
              const imgHeight = (canvas.height * pageWidth) / canvas.width

              if (i > 0) {
                pdf.addPage()
              }

              pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)

              // Clean up iframe
              document.body.removeChild(iframe)
              resolve(null)
            })
          }
        }, 100)
      })
    }

    // Download PDF
    pdf.save(fileName)
  } catch (error) {
    console.error("PDF generation error:", error)
    throw new Error("Failed to generate PDF. Please try again.")
  }
}
