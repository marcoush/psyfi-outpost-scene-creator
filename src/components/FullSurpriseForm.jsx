import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function FullSurpriseForm({ onSubmit, onCancel }) {
  const [overallIdea, setOverallIdea] = useState("");
  const [guardrails, setGuardrails] = useState("");
  const [signatureNotes, setSignatureNotes] = useState("");
  const [humanSoul, setHumanSoul] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ overallIdea, guardrails, signatureNotes, humanSoul });
  };

  return (
    <div className="fixed inset-0 bg-neutral-950 bg-opacity-75 flex items-center justify-center z-50">
      <Card className="bg-neutral-900 border-neutral-800 rounded-2xl shadow-xl max-w-2xl w-full mx-auto">
        <CardContent className="p-6 space-y-6">
          <h1 className="text-3xl font-bold text-center">Full Surprise Output Configuration</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="overallIdea" className="text-sm font-medium leading-none">1) Overall Idea to be followed (optional)</label>
              <Textarea
                id="overallIdea"
                value={overallIdea}
                onChange={(e) => setOverallIdea(e.target.value)}
                placeholder="e.g., A hidden research facility studying rare bioluminescent flora."
                className="bg-neutral-950 border-neutral-800 min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="guardrails" className="text-sm font-medium leading-none">2) Any Guardrails (e.g., no humans?)</label>
              <Textarea
                id="guardrails"
                value={guardrails}
                onChange={(e) => setGuardrails(e.target.value)}
                placeholder="e.g., No overt human presence, focus on alien architecture."
                className="bg-neutral-950 border-neutral-800 min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="signatureNotes" className="text-sm font-medium leading-none">3) Any Signature Notes?</label>
              <Input
                id="signatureNotes"
                value={signatureNotes}
                onChange={(e) => setSignatureNotes(e.target.value)}
                placeholder="e.g., A recurring symbol of a stylized eye."
                className="bg-neutral-950 border-neutral-800"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="humanSoul" className="text-sm font-medium leading-none">4) Any Human Soul?</label>
              <Input
                id="humanSoul"
                value={humanSoul}
                onChange={(e) => setHumanSoul(e.target.value)}
                placeholder="e.g., A single, well-loved potted plant on a cold metal desk."
                className="bg-neutral-950 border-neutral-800"
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
              <Button type="submit">Create</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
