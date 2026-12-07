import React from "react";
import { DesignEditor } from "@/components/goedit/editor/DesignEditor";

interface SavedEditorPageProps {
  params: Promise<{ id: string }>;
}

export default async function SavedEditorPage({
  params,
}: SavedEditorPageProps) {
  const { id } = await params;
  return <DesignEditor designId={id} />;
}
