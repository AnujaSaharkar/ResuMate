"use client";

import { Resume } from "@/types/frontend.types";
import { generatePdfFilename } from "@/lib/utils";
import React from "react";
import ReactDOM from "react-dom/client";
import { ResumePreview } from "@/components/resume/preview/ResumePreview";

export async function exportResumeToPdf(resume: Resume): Promise<void> {
  // Wait for fonts to be ready
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading error fallback
    }
  }

  // Create an off-screen container
  const offscreenContainer = document.createElement("div");
  offscreenContainer.style.position = "fixed";
  offscreenContainer.style.left = "-9999px";
  offscreenContainer.style.top = "0";
  offscreenContainer.style.width = "794px";
  offscreenContainer.style.backgroundColor = "#ffffff";
  offscreenContainer.style.zIndex = "-9999";
  offscreenContainer.style.pointerEvents = "none";
  document.body.appendChild(offscreenContainer);

  // Render ResumePreview into the offscreen container
  const root = ReactDOM.createRoot(offscreenContainer);
  root.render(React.createElement(ResumePreview, { resume }));

  // Give React time to paint + fonts/images to stabilize
  await new Promise((res) => setTimeout(res, 400));

  const clonedElement = offscreenContainer.querySelector(
    "#resume-preview-document"
  ) as HTMLElement | null;

  if (!clonedElement) {
    root.unmount();
    document.body.removeChild(offscreenContainer);
    throw new Error("Failed to render resume preview for PDF export");
  }

  // Ensure proper width for capture
  clonedElement.style.width = "794px";

  try {
    // Dynamic import to avoid SSR issues
    const [jsPDFModule, html2canvasModule] = await Promise.all([
      import("jspdf"),
      import("html2canvas"),
    ]);

    const jsPDF = jsPDFModule.default;
    const html2canvas = html2canvasModule.default;

    // Capture with high DPI scale
    const canvas = await html2canvas(clonedElement, {
      scale: 2.5,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
      width: 794,
      height: clonedElement.scrollHeight,
    });

    const A4_WIDTH_MM = 210;
    const A4_HEIGHT_MM = 297;

    // Extract link elements and calculate positions relative to container
    const linkNodes = Array.from(clonedElement.querySelectorAll("a"));
    const clonedRect = clonedElement.getBoundingClientRect();
    const pxToMm = A4_WIDTH_MM / (clonedRect.width || 794);

    const pdfLinks = linkNodes
      .map((a) => {
        const href = a.getAttribute("href");
        if (!href || href === "#" || href.startsWith("javascript:")) return null;
        const rect = a.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        return {
          url: href,
          leftPx: rect.left - clonedRect.left,
          topPx: rect.top - clonedRect.top,
          widthPx: rect.width,
          heightPx: rect.height,
        };
      })
      .filter(Boolean) as Array<{
      url: string;
      leftPx: number;
      topPx: number;
      widthPx: number;
      heightPx: number;
    }>;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const imgWidth = A4_WIDTH_MM;
    const imgHeight = (canvas.height * A4_WIDTH_MM) / canvas.width;

    if (imgHeight <= A4_HEIGHT_MM) {
      pdf.addImage(
        canvas.toDataURL("image/jpeg", 0.98),
        "JPEG",
        0,
        0,
        imgWidth,
        imgHeight
      );

      // Add interactive links to PDF
      pdfLinks.forEach((link) => {
        pdf.link(
          link.leftPx * pxToMm,
          link.topPx * pxToMm,
          link.widthPx * pxToMm,
          link.heightPx * pxToMm,
          { url: link.url }
        );
      });
    } else {
      // Split into multiple pages
      const pageHeightInPx = (A4_HEIGHT_MM * canvas.width) / A4_WIDTH_MM;
      let pageTop = 0;
      let isFirstPage = true;

      while (pageTop < canvas.height) {
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = Math.min(pageHeightInPx, canvas.height - pageTop);

        const ctx = pageCanvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
          ctx.drawImage(
            canvas,
            0,
            pageTop,
            canvas.width,
            pageCanvas.height,
            0,
            0,
            canvas.width,
            pageCanvas.height
          );
        }

        const pageImgHeight = (pageCanvas.height * A4_WIDTH_MM) / canvas.width;

        if (!isFirstPage) {
          pdf.addPage();
        }

        pdf.addImage(
          pageCanvas.toDataURL("image/jpeg", 0.98),
          "JPEG",
          0,
          0,
          imgWidth,
          pageImgHeight
        );

        const currentPageTop = pageTop;
        const currentPageBottom = pageTop + pageHeightInPx;

        pdfLinks.forEach((link) => {
          if (link.topPx >= currentPageTop && link.topPx < currentPageBottom) {
            pdf.link(
              link.leftPx * pxToMm,
              (link.topPx - currentPageTop) * pxToMm,
              link.widthPx * pxToMm,
              link.heightPx * pxToMm,
              { url: link.url }
            );
          }
        });

        pageTop += pageHeightInPx;
        isFirstPage = false;
      }
    }

    const filename = generatePdfFilename(
      resume.personalInfo?.fullname || resume.title || "Resume"
    );

    pdf.save(filename);
  } finally {
    // Clean up: unmount React tree and remove offscreen container
    root.unmount();
    if (document.body.contains(offscreenContainer)) {
      document.body.removeChild(offscreenContainer);
    }
  }
}

