"use client";
import { BuilderContent, isPreviewing, Content } from "@builder.io/sdk-react";
import DefaultErrorPage from "next/error";
import { config } from "@/config";
import { CUSTOM_COMPONENTS } from "@/builder-registry";
import { filterComponentsForModel } from "@/utils/register-insert-menu";

interface RenderBuilderContentProps {
  content: BuilderContent | null;
  model: string;
  /** Optional data to inject (e.g. for Hybrid pattern: data={{ article: articleContent }}) */
  data?: Record<string, unknown>;
  /** Active locale code (e.g. "es-ES") — forwarded to Builder for localized content */
  locale?: string;
}

export function RenderBuilderContent({ content, model, data, locale }: RenderBuilderContentProps) {
  const customData = { ...data, hello: 'hi' }

  if (content || isPreviewing()) {
    return (
      <Content
        key={`${content?.id ?? "empty"}-${locale ?? "default"}`}
        content={content}
        apiKey={config.envs.builderApiKey}
        model={model}
        customComponents={filterComponentsForModel(CUSTOM_COMPONENTS, model)}
        locale={locale}
        data={customData}
      />
    );
  }
  return <DefaultErrorPage statusCode={404} />;
}
