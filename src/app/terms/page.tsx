"use client";

import { useEffect, useState } from "react";

// Function to process and clean up the HTML content
function processHtmlContent(html: string): string {
  if (!html || typeof window === "undefined") return html;

  let processedHtml = html;

  // Replace multiple consecutive <br> tags with proper spacing
  processedHtml = processedHtml.replace(/(<br\s*\/?>){3,}/gi, "<br /><br />");
  
  // Wrap section headings (all caps text on their own line) in strong tags with section-heading class
  processedHtml = processedHtml.replace(
    /<br\s*\/?>\s*([A-Z][A-Z\s&()]+(?:POLICY|OVERVIEW|SCOPE|PROCEDURES|DILIGENCE|RETENTION|PRIVACY|TRAINING|UPDATES|TERMS|CONDITIONS|AGREEMENT|SERVICES|ACCOUNT|PAYMENT|LIABILITY|INTELLECTUAL|PROPERTY|GOVERNING|LAW|DISPUTE|RESOLUTION)?)\s*<br\s*\/?>/gi,
    '<br /><strong class="section-heading">$1</strong><br />'
  );

  // Clean up excessive spacing
  processedHtml = processedHtml.replace(/(<br\s*\/?>){4,}/gi, "<br /><br />");

  return processedHtml;
}

export default function Terms() {
  const [htmlContent, setHtmlContent] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const BASE = process.env.NEXT_PUBLIC_APP_API_URL;

    async function load() {
      try {
        if (!BASE) {
          console.error("NEXT_PUBLIC_APP_API_URL is not set");
          setLoading(false);
          return;
        }

        const res = await fetch(
          `${BASE}/v1/preferences/web-content/legal?key=terms-and-conditions`
        );
        
        // Check if response is HTML or JSON
        const contentType = res.headers.get("content-type");
        let html = "";
        
        if (contentType?.includes("text/html")) {
          // If it's HTML, get the text directly
          html = await res.text();
        } else {
          // If it's JSON, try to extract HTML from the response
          const json = await res.json();
          // Normalize response: support { data: {...} } and direct {...}
          const payload = (json && (json.data ?? json)) as any;
          
          // Try different possible paths for the HTML content
          html = 
            payload?.body?.view?.value || 
            payload?.html || 
            payload?.data?.body?.view?.value ||
            payload?.data?.html ||
            "";
        }

        // Process the HTML to improve structure
        const processed = processHtmlContent(html);
        setHtmlContent(processed);
      } catch (err) {
        console.error("Failed to fetch terms", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-32">
      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      )}

      {!loading && htmlContent && (
        <div className="legal-content prose prose-lg max-w-none">
          <div
            className="kyc-policy-content"
            dangerouslySetInnerHTML={{
              __html: htmlContent,
            }}
          />
        </div>
      )}

      {!loading && !htmlContent && (
        <div className="text-center py-12">
          <p className="text-red-500">Unable to load Terms & Conditions.</p>
        </div>
      )}
    </main>
  );
}
