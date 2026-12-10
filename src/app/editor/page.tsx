import React from "react";
import { DesignEditor } from "@/components/goedit/editor/DesignEditor";

interface EditorPageProps {
  searchParams: Promise<{
    template?: string;
    adminTemplate?: string;
    width?: string;
    height?: string;
    label?: string;
    title?: string;
    tab?: string;
  }>;
}

export default async function EditorPage({ searchParams }: EditorPageProps) {
  const params = await searchParams;
  const width = params.width ? Number(params.width) || 794 : 794;
  const height = params.height ? Number(params.height) || 1123 : 1123;

  return (
    <DesignEditor
      templateId={params.template}
      adminTemplateId={params.adminTemplate}
      initialWidth={width}
      initialHeight={height}
      initialLabel={params.label || `${width} × ${height}`}
      initialTitle={params.title || "Untitled Church Design"}
      initialTab={params.tab}
    />
  );
}
