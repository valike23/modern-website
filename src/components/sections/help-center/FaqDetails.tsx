"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";

const FaqDetails = () => {
  const params = useParams();
  const [faq, setFaq] = useState<any>(null);

  const fetchFaq = useCallback(async () => {
    const response = await fetch(
      `https://dtunes.ng/blog/wp-json/wp/v2/faq?slug=${params.slug}`
    );
    const data = await response.json();
    setFaq(data[0]);
  }, [params.slug]);

  useEffect(() => {
    fetchFaq();
  }, [fetchFaq]);

  return (
    <div className="my-32 max-w-screen-xl mx-auto px-6">
      {faq && (
        <div
          dangerouslySetInnerHTML={{ __html: faq.content?.rendered || "" }}
        />
      )}
    </div>
  );
};

export default FaqDetails;
