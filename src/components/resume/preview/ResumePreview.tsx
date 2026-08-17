"use client";

import React from "react";
import { Resume } from "@/types/frontend.types";
import { Mail, Phone, MapPin, Globe, ExternalLink } from "lucide-react";

function GithubIcon({ size = 11 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 11 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface ResumePreviewProps {
  resume: Resume;
}

const fontMap: Record<string, string> = {
  Inter: "'Inter', sans-serif",
  Roboto: "'Roboto', sans-serif",
  "Open Sans": "'Open Sans', sans-serif",
  Lato: "'Lato', sans-serif",
  Montserrat: "'Montserrat', sans-serif",
  Poppins: "'Poppins', sans-serif",
  Merriweather: "'Merriweather', serif",
  Georgia: "Georgia, serif",
  "Times New Roman": "'Times New Roman', Times, serif",
  Arial: "Arial, sans-serif",
};

const colorMap: Record<string, { primary: string; subtle: string; text: string }> = {
  orange: { primary: "#f97316", subtle: "#fff7ed", text: "#ea580c" },
  blue: { primary: "#2563eb", subtle: "#eff6ff", text: "#1d4ed8" },
  green: { primary: "#16a34a", subtle: "#f0fdf4", text: "#15803d" },
  purple: { primary: "#9333ea", subtle: "#faf5ff", text: "#7e22ce" },
  red: { primary: "#dc2626", subtle: "#fef2f2", text: "#b91c1c" },
  neutral: { primary: "#334155", subtle: "#f8fafc", text: "#1e293b" },
};

const spacingMap: Record<string, { padding: string; sectionGap: string; lineHeight: string }> = {
  compact: { padding: "24px 32px", sectionGap: "6px", lineHeight: "1.3" },
  comfortable: { padding: "32px 40px", sectionGap: "8px", lineHeight: "1.45" },
  spacious: { padding: "40px 48px", sectionGap: "12px", lineHeight: "1.6" },
};

/* ---- Utility: render a row with left content and right-aligned date ---- */
function TitleDateRow({
  left,
  right,
}: {
  left: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "auto" }}>
      <tbody>
        <tr>
          <td style={{ padding: 0, verticalAlign: "top", wordBreak: "break-word" }}>{left}</td>
          {right && (
            <td
              style={{
                padding: 0,
                verticalAlign: "top",
                textAlign: "right",
                whiteSpace: "nowrap",
                paddingLeft: "14px",
              }}
            >
              {right}
            </td>
          )}
        </tr>
      </tbody>
    </table>
  );
}

/* ---- Format description text into clean bullet list ---- */
function DescriptionList({ text, color }: { text: string; color: string }) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  return (
    <ul
      style={{
        margin: "3px 0 0 0",
        paddingLeft: "16px",
        listStyleType: "disc",
        color,
        fontSize: "9.5pt",
      }}
    >
      {lines.map((line, i) => {
        // Strip leading bullet chars if present
        const cleaned = line.replace(/^[•\-*]\s*/, "");
        return (
          <li
            key={i}
            style={{
              margin: "1px 0",
              paddingLeft: "2px",
              textAlign: "justify",
            }}
          >
            {cleaned}
          </li>
        );
      })}
    </ul>
  );
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const {
    personalInfo,
    summary,
    skills,
    workExperience,
    projects,
    education,
    certifications,
    template = "classic",
    font = "Inter",
    accentColor = "orange",
    showPhoto = false,
    photo = "",
    photoStyle = "circle",
    spacing = "comfortable",
  } = resume;

  const activeFont = fontMap[font] || fontMap.Inter;
  const activeColor = colorMap[accentColor] || colorMap.orange;
  const activeSpacing = spacingMap[spacing] || spacingMap.comfortable;

  return (
    <div
      id="resume-preview-document"
      style={{
        fontFamily: activeFont,
        fontSize: "10.5pt",
        lineHeight: activeSpacing.lineHeight,
        color: "#1c1917",
        backgroundColor: "#ffffff",
        width: "100%",
        maxWidth: "794px",
        margin: "0 auto",
        padding: activeSpacing.padding,
        boxSizing: "border-box",
      }}
    >
      {/* Template-based Layout Renders */}
      {template === "modern" && (
        <ModernHeader personalInfo={personalInfo} showPhoto={showPhoto} photo={photo} photoStyle={photoStyle} activeColor={activeColor} />
      )}

      {template === "creative" && (
        <CreativeHeader personalInfo={personalInfo} showPhoto={showPhoto} photo={photo} photoStyle={photoStyle} activeColor={activeColor} />
      )}

      {template === "executive" && (
        <ExecutiveHeader personalInfo={personalInfo} showPhoto={showPhoto} photo={photo} photoStyle={photoStyle} activeColor={activeColor} />
      )}

      {(template === "classic" || template === "minimal" || template === "professional") && (
        <StandardHeader
          personalInfo={personalInfo}
          showPhoto={showPhoto}
          photo={photo}
          photoStyle={photoStyle}
          activeColor={activeColor}
          isMinimal={template === "minimal"}
          isProfessional={template === "professional"}
        />
      )}

      {/* ---- Sections Container ---- */}
      <div style={{ display: "flex", flexDirection: "column", gap: activeSpacing.sectionGap, marginTop: "14px" }}>
        {/* Summary */}
        {summary && (
          <Section title="Professional Summary" activeColor={activeColor} template={template}>
            <p style={{ margin: 0, textAlign: "justify", fontSize: "10pt", color: "#334155" }}>{summary}</p>
          </Section>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <Section title="Technical Skills" activeColor={activeColor} template={template}>
            {template === "creative" ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {skills.map((s, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: activeColor.subtle,
                      color: activeColor.text,
                      border: `1px solid ${activeColor.primary}30`,
                      padding: "2px 8px",
                      borderRadius: "4px",
                      fontSize: "9pt",
                      fontWeight: 500,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: "10pt", color: "#334155" }}>
                <strong style={{ color: "#0f172a" }}>Skills: </strong>
                {skills.join(" • ")}
              </p>
            )}
          </Section>
        )}

        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <Section title="Work Experience" activeColor={activeColor} template={template}>
            {workExperience.map((exp, i) => (
              <div key={i} style={{ marginBottom: i < workExperience.length - 1 ? "10px" : "0" }}>
                <TitleDateRow
                  left={
                    <div>
                      <strong style={{ fontSize: "10.5pt", color: "#0f172a" }}>{exp.position}</strong>
                      {exp.company && (
                        <span style={{ color: activeColor.primary, fontWeight: 600 }}> — {exp.company}</span>
                      )}
                    </div>
                  }
                  right={
                    (exp.startDate || exp.endDate) ? (
                      <span style={{ fontSize: "9pt", color: "#64748b", fontWeight: 500 }}>
                        {exp.startDate} — {exp.endDate || "Present"}
                      </span>
                    ) : undefined
                  }
                />
                {exp.description && (
                  <DescriptionList text={exp.description} color="#334155" />
                )}
              </div>
            ))}
          </Section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <Section title="Key Projects" activeColor={activeColor} template={template}>
            {projects.map((proj, i) => (
              <div key={i} style={{ marginBottom: i < projects.length - 1 ? "10px" : "0" }}>
                {/* Project title */}
                <strong style={{ fontSize: "10.5pt", color: "#0f172a" }}>{proj.title}</strong>

                {/* URLs with icons below the project title */}
                {(proj.githubURL || proj.liveURL) && (
                  <div style={{ fontSize: "8.5pt", color: "#64748b", marginTop: "2px", wordBreak: "break-all", lineHeight: "1.35", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                    {proj.githubURL && (
                      <a
                        href={proj.githubURL.startsWith("http") ? proj.githubURL : `https://${proj.githubURL}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: activeColor.text, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "3px" }}
                      >
                        <GithubIcon size={11} />
                        <span>{proj.githubURL}</span>
                      </a>
                    )}
                    {proj.liveURL && (
                      <a
                        href={proj.liveURL.startsWith("http") ? proj.liveURL : `https://${proj.liveURL}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: activeColor.text, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "3px" }}
                      >
                        <ExternalLink size={11} style={{ flexShrink: 0 }} />
                        <span>{proj.liveURL}</span>
                      </a>
                    )}
                  </div>
                )}

                {/* Tech stack */}
                {proj.techStack && proj.techStack.length > 0 && (
                  <p style={{ margin: "2px 0 0 0", fontSize: "9pt", color: "#475569" }}>
                    <em>Tech Stack: {proj.techStack.join(", ")}</em>
                  </p>
                )}

                {/* Description */}
                {proj.description && (
                  <p
                    style={{
                      margin: "3px 0 0 0",
                      fontSize: "9.5pt",
                      color: "#334155",
                      textAlign: "justify",
                    }}
                  >
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </Section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <Section title="Education" activeColor={activeColor} template={template}>
            {education.map((edu, i) => {
              const hasResult = edu.resultValue && edu.resultValue.trim() !== "";
              const label =
                edu.resultType === "percentage"
                  ? "Percentage"
                  : edu.resultType === "grade"
                  ? "Grade"
                  : "CGPA";

              const val =
                edu.resultType === "percentage" && !edu.resultValue?.includes("%")
                  ? `${edu.resultValue}%`
                  : edu.resultValue;

              return (
                <div key={i} style={{ marginBottom: i < education.length - 1 ? "8px" : "0" }}>
                  <TitleDateRow
                    left={
                      <div>
                        <strong style={{ fontSize: "10.5pt", color: "#0f172a" }}>{edu.degree}</strong>
                        {edu.institute && <span style={{ color: "#475569" }}> — {edu.institute}</span>}
                      </div>
                    }
                    right={
                      (edu.startDate || edu.endDate) ? (
                        <span style={{ fontSize: "9pt", color: "#64748b" }}>
                          {edu.startDate} — {edu.endDate}
                        </span>
                      ) : undefined
                    }
                  />
                  {hasResult && (
                    <p style={{ margin: "2px 0 0 0", fontSize: "9.5pt", color: "#334155", fontWeight: 500 }}>
                      <span style={{ color: activeColor.text, fontWeight: 600 }}>{label}:</span> {val}
                    </p>
                  )}
                </div>
              );
            })}
          </Section>
        )}

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <Section title="Certifications" activeColor={activeColor} template={template}>
            <ul
              style={{
                margin: 0,
                paddingLeft: "16px",
                listStyleType: "disc",
                color: "#334155",
                fontSize: "9.5pt",
              }}
            >
              {certifications.map((cert, i) => (
                <li key={i} style={{ margin: "2px 0", paddingLeft: "2px" }}>
                  {cert}
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </div>
  );
}

// ---- Header Layout Variants ----

function StandardHeader({ personalInfo, showPhoto, photo, photoStyle, activeColor, isMinimal, isProfessional }: any) {
  return (
    <div style={{ textAlign: isMinimal ? "left" : "center", marginBottom: "12px", borderBottom: isMinimal ? "1px solid #e2e8f0" : `2px solid ${activeColor.primary}`, paddingBottom: "12px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: isMinimal ? "flex-start" : "center", gap: "16px" }}>
        {showPhoto && photo && (
          <img src={photo} alt="Profile" style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: photoStyle === "circle" ? "50%" : "8px", border: `2px solid ${activeColor.primary}` }} />
        )}
        <div>
          <h1 style={{ fontSize: isProfessional ? "20pt" : "18pt", fontWeight: "bold", margin: "0 0 4px 0", color: isProfessional ? activeColor.primary : "#0f172a", letterSpacing: "0.5px" }}>
            {personalInfo?.fullname || "Your Name"}
          </h1>
          <ContactLine personalInfo={personalInfo} isMinimal={isMinimal} />
        </div>
      </div>
    </div>
  );
}

function ModernHeader({ personalInfo, showPhoto, photo, photoStyle, activeColor }: any) {
  return (
    <div style={{ backgroundColor: activeColor.subtle, padding: "20px 24px", borderRadius: "8px", borderLeft: `6px solid ${activeColor.primary}`, marginBottom: "14px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {showPhoto && photo && (
          <img src={photo} alt="Profile" style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: photoStyle === "circle" ? "50%" : "8px", border: `2px solid ${activeColor.primary}` }} />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "20pt", fontWeight: "bold", margin: "0 0 4px 0", color: activeColor.text, letterSpacing: "0.5px" }}>
            {personalInfo?.fullname || "Your Name"}
          </h1>
          <ContactLine personalInfo={personalInfo} isMinimal />
        </div>
      </div>
    </div>
  );
}

function CreativeHeader({ personalInfo, showPhoto, photo, photoStyle, activeColor }: any) {
  return (
    <div style={{ borderBottom: `3px solid ${activeColor.primary}`, paddingBottom: "14px", marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: "22pt", fontWeight: 800, margin: "0 0 4px 0", color: activeColor.primary, textTransform: "uppercase", letterSpacing: "1px" }}>
            {personalInfo?.fullname || "Your Name"}
          </h1>
          <ContactLine personalInfo={personalInfo} isMinimal />
        </div>
        {showPhoto && photo && (
          <img src={photo} alt="Profile" style={{ width: "72px", height: "72px", objectFit: "cover", borderRadius: photoStyle === "circle" ? "50%" : "8px", border: `3px solid ${activeColor.primary}` }} />
        )}
      </div>
    </div>
  );
}

function ExecutiveHeader({ personalInfo, showPhoto, photo, photoStyle, activeColor }: any) {
  return (
    <div style={{ textAlign: "center", paddingBottom: "16px", marginBottom: "16px", borderBottom: `1px solid ${activeColor.primary}` }}>
      {showPhoto && photo && (
        <div style={{ marginBottom: "10px" }}>
          <img src={photo} alt="Profile" style={{ width: "76px", height: "76px", objectFit: "cover", borderRadius: photoStyle === "circle" ? "50%" : "8px", border: `2px solid ${activeColor.primary}`, margin: "0 auto" }} />
        </div>
      )}
      <h1 style={{ fontSize: "22pt", fontFamily: "Georgia, serif", fontWeight: "normal", margin: "0 0 6px 0", color: "#0f172a", letterSpacing: "1.5px" }}>
        {personalInfo?.fullname || "Your Name"}
      </h1>
      <ContactLine personalInfo={personalInfo} />
    </div>
  );
}

function ContactLine({ personalInfo, isMinimal }: { personalInfo?: any; isMinimal?: boolean }) {
  const items: Array<{ icon: React.ReactNode; text: string; href?: string }> = [];

  if (personalInfo?.mobile) {
    items.push({
      icon: <Phone size={11} />,
      text: personalInfo.mobile,
    });
  }

  if (personalInfo?.email) {
    items.push({
      icon: <Mail size={11} />,
      text: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    });
  }

  if (personalInfo?.address) {
    items.push({
      icon: <MapPin size={11} />,
      text: personalInfo.address,
    });
  }

  if (personalInfo?.linkedin) {
    const href = personalInfo.linkedin.startsWith("http")
      ? personalInfo.linkedin
      : `https://${personalInfo.linkedin}`;
    items.push({
      icon: <LinkedinIcon size={11} />,
      text: personalInfo.linkedin,
      href,
    });
  }

  if (personalInfo?.github) {
    const href = personalInfo.github.startsWith("http")
      ? personalInfo.github
      : `https://${personalInfo.github}`;
    items.push({
      icon: <GithubIcon size={11} />,
      text: personalInfo.github,
      href,
    });
  }

  if (personalInfo?.portfolio) {
    const href = personalInfo.portfolio.startsWith("http")
      ? personalInfo.portfolio
      : `https://${personalInfo.portfolio}`;
    items.push({
      icon: <Globe size={11} />,
      text: personalInfo.portfolio,
      href,
    });
  }

  if (items.length === 0) return null;

  return (
    <div
      style={{
        fontSize: "9pt",
        color: "#475569",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: isMinimal ? "flex-start" : "center",
        alignItems: "center",
        gap: "10px",
        marginTop: "6px",
      }}
    >
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <span style={{ color: "#64748b", display: "inline-flex", alignItems: "center" }}>
              {item.icon}
            </span>
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith("mailto:") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {item.text}
              </a>
            ) : (
              <span>{item.text}</span>
            )}
          </span>
          {index < items.length - 1 && <span style={{ color: "#cbd5e1" }}>•</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function Section({ title, activeColor, template, children }: { title: string; activeColor: any; template: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "2px" }}>
      <h2
        style={{
          fontSize: "10.5pt",
          fontWeight: "bold",
          textTransform: "uppercase",
          letterSpacing: "0.8px",
          margin: "0 0 4px 0",
          paddingBottom: "6px",
          lineHeight: "1.3",
          color: template === "creative" ? activeColor.text : "#0f172a",
          borderBottom: template === "minimal" ? "1px solid #cbd5e1" : `1.5px solid ${activeColor.primary}`,
        }}
      >
        {title}
      </h2>
      <div style={{ paddingTop: "8px" }}>{children}</div>
    </div>
  );
}

