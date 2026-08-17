"use client";

import React from "react";
import { ATSResult } from "@/types/frontend.types";
import { getScoreColor, getScoreLabel } from "@/lib/utils";
import { CheckCircle, AlertTriangle, Search, TrendingUp } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ATSScoreDisplayProps {
  result: ATSResult;
}

const CATEGORY_LABELS: Record<string, string> = {
  keywordOptimization: "Keyword Optimization",
  skills: "Skills",
  workExperience: "Work Experience",
  contentQuality: "Content Quality",
  atsReadability: "ATS Readability",
  professionalSummary: "Professional Summary",
  educationAndCertifications: "Education & Certs",
};

export function ATSScoreDisplay({ result }: ATSScoreDisplayProps) {
  const color = getScoreColor(result.overallScore);
  const label = getScoreLabel(result.overallScore);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Overall Score */}
      <Card padding="lg">
        <div className="flex items-center gap-6">
          {/* Circular score indicator */}
          <div className="relative flex-shrink-0">
            <svg width="88" height="88" viewBox="0 0 88 88">
              {/* Background ring */}
              <circle cx="44" cy="44" r="38" fill="none" stroke="var(--bg-muted)" strokeWidth="7" />
              {/* Score ring */}
              <circle
                cx="44"
                cy="44"
                r="38"
                fill="none"
                stroke={color}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${(result.overallScore / 100) * 2 * Math.PI * 38} ${2 * Math.PI * 38}`}
                strokeDashoffset={2 * Math.PI * 38 * 0.25}
                style={{ transition: "stroke-dasharray 1s ease" }}
              />
              <text x="44" y="44" textAnchor="middle" dominantBaseline="middle" fill={color} style={{ fontSize: "18px", fontWeight: "700", fontFamily: "inherit" }}>
                {result.overallScore}
              </text>
              <text x="44" y="58" textAnchor="middle" fill="var(--text-tertiary)" style={{ fontSize: "9px", fontFamily: "inherit" }}>
                /100
              </text>
            </svg>
          </div>
          <div>
            <p className="text-[11px] text-[var(--text-tertiary)] uppercase tracking-wider font-medium mb-1">ATS Compatibility Score</p>
            <p className="text-2xl font-bold" style={{ color }}>{label}</p>
            <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-sm">{result.summary}</p>
          </div>
        </div>
      </Card>

      {/* Category Scores */}
      <Card padding="md">
        <CardHeader>
          <span className="text-sm font-semibold text-[var(--text-primary)]">Category Breakdown</span>
        </CardHeader>
        <div className="space-y-3">
          {Object.entries(result.categoryScores).map(([key, score]) => (
            <div key={key}>
              <div className="flex justify-between mb-1">
                <span className="text-xs text-[var(--text-secondary)]">{CATEGORY_LABELS[key] ?? key}</span>
                <span className="text-xs font-semibold" style={{ color: getScoreColor(score) }}>{score}</span>
              </div>
              <div className="score-bar">
                <div
                  className="score-bar-fill"
                  style={{ width: `${score}%`, backgroundColor: getScoreColor(score) }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Strengths */}
        {result.strengths.length > 0 && (
          <Card padding="md">
            <CardHeader>
              <div className="flex items-center gap-2 text-[var(--success)]">
                <CheckCircle size={15} />
                <span className="text-sm font-semibold text-[var(--text-primary)]">Strengths</span>
              </div>
            </CardHeader>
            <ul className="space-y-2">
              {result.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <TrendingUp size={13} className="text-[var(--success)] mt-0.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Improvements */}
        {result.improvements.length > 0 && (
          <Card padding="md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle size={15} className="text-[var(--warning)]" />
                <span className="text-sm font-semibold text-[var(--text-primary)]">Improvements</span>
              </div>
            </CardHeader>
            <ul className="space-y-2">
              {result.improvements.map((imp, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--warning)] mt-0.5 flex-shrink-0">→</span>
                  {imp}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Missing Keywords */}
      {result.missingKeywords.length > 0 && (
        <Card padding="md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Search size={15} className="text-[var(--text-tertiary)]" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">Missing Keywords</span>
            </div>
          </CardHeader>
          <div className="flex flex-wrap gap-2">
            {result.missingKeywords.map((kw, i) => (
              <Badge key={i} variant="default">{kw}</Badge>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
