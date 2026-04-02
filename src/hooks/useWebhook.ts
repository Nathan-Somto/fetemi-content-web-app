import { useGlobal } from "../contexts/GlobalContext";

// Wrap base URLs in DEV_MODE so user can switch between mock and real URLs easily
const DEV_MODE = false;
const BASE_URL = DEV_MODE ? "/mock-webhook" : "https://cohort2pod1.app.n8n.cloud/webhook";

export function useWebhook() {
  const { loading, setLoading, error, setError, setLoadingMessage } = useGlobal();

  const post = async <T>(endpoint: string, body: any, customLoadingMessage?: string): Promise<T | null> => {
    setLoadingMessage(customLoadingMessage || "Loading...");
    setLoading(true);
    setError(null);
    try {
      /* if (endpoint === "/article-submit" || endpoint === "/select-article-draft") {
        // Mocking the webhook replies
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (endpoint === "/article-submit" || endpoint === "/webhook/regenerate") {
          return ({
            "success": true,
            "sessionId": "444f9130-c76e-40a6-a4a8-3e07d59639ac",
            "drafts": [
              {
                "id": "A",
                "title": "# Growth in 2026: Why Traditional Marketing Is Holding You Back",
                "metaDescription": "Rethink your growth strategy for 2026—see why clinging to old marketing tactics could stall your business.",
                "body": "Every business aims for growth in 2026. But what if sticking to traditional marketing tactics is working against you? The world of marketing is evolving faster than ever, and holding onto old strategies may actually restrict your company's growth. \n\n## Why Traditional Marketing Fails Today\n\nIn 2026, growth isn't about doing more of the same. Marketing strategies that worked five years ago are now outdated. For example, brands invested heavily in generic email blasts and one-size-fits-all ads. But recent statistics show only 8.4% of marketers now view email open rates as a key metric, and adblocking is at an all-time high (25% of US consumers use ad blockers, Statista).\n\n### Old Channels, New Results?\nEven tried-and-true methods, like email and display ads, are struggling. Segmentation and personalization have become essential; segmented emails drive 30% more opens and 50% more clicks (HubSpot). Sticking to basic blasts is no longer enough for true growth.\n\n[IMAGE: Frustrated marketer looking at poor results from a traditional ad campaign]\n\n## Digital Transformation Is a Must\n\nSmartphones are reshaping marketing: 63% of consumers now prefer to find information via mobile, and 78% of retail website visits happen on phones. Brands focusing on desktop-only strategies will fall behind competitors prioritizing mobile-first experiences. \n\n### Social Media: The Real Opportunity\nSocial media platforms like Instagram, TikTok, and LinkedIn are now powerhouses for growth. Instagram leads with 70% of marketers, and TikTok is set to become the go-to for short-form content in 2026. If you're still funneling your budget into platforms that don't align with your audience's habits, you're missing out on real growth opportunities ([DataReportal Global Overview](https://datareportal.com/reports/digital-2025-global-overview-report)).\n\n## Pivot from Volume to Value\n\nIn 2026, blindly chasing high-traffic numbers no longer leads to growth. CRO (Conversion Rate Optimization) now stands as the second-most used technique among marketers, just behind audience segmentation. Average e-commerce conversion rates are under 2%, but the best marketers invest in deep audience understanding and tailored content.\n\n### Personalization Is the New Growth Hack\n93% of marketers see improved leads and purchases with personalization. From product recommendations to custom email campaigns, personalization is the thread tying successful 2026 growth strategies together. \n\n## Embrace AI and Voice Search to Leap Ahead\n\nArtificial intelligence is not a luxury—it's a necessity. Over 92% of marketers now use SEO for both traditional and AI-powered search engines, and nearly 30% have seen traffic decrease due to consumer use of AI tools for research. AI-driven tools are essential to gain back visibility and drive growth. \n\nVoice assistants are also on the rise. With over 20% of users employing voice search and 73.7% of marketers increasing investments in voice optimization, brands ignoring this will miss the next wave of online discovery ([Statista Voice Assistant Forecast](https://www.statista.com/statistics/1384575/voice-assistant-users-united-states/)).\n\n## Rethink Your Investment: Focus on Video and Community\n\nShort-form video is now the best ROI content format. 49% of marketers rank it first, and nearly 94% plan to use AI when creating content by 2026. Building an active community—especially in social media—is no longer a 'nice to have.' 90% of social media marketers say it's crucial for success.\n\n## Growth Action Plan: Ditch the Old, Double Down on What Works\n\nTo lead growth in 2026, abandon outdated tactics. Go mobile-first, embrace personalization, automate with AI, and bet big on community and video. The businesses willing to pivot are poised to win.\n\nReady to break out of the rut? Start reviewing your strategy for what’s driving real growth—or get left behind.\n\nMETA: Rethink growth in 2026: Why sticking to traditional marketing could be holding your business back."
              },
              {
                "id": "B",
                "title": "# How to Drive Growth in 2026: Actionable Steps for Immediate Results",
                "metaDescription": "Discover practical steps to drive business growth in 2026 with proven, real-world marketing tactics.",
                "body": "If you’re wondering, \"How can I grow my business in 2026?\"—the answer is simpler than you think. Growth comes from focusing on what actually works for today's consumers, based on fresh data and proven marketing tactics.\n\n## Focus on Customer-Centric Marketing\n\nStart by putting your customers first. Brands that prioritize experience, personalization, and value see better growth. For instance, 93% of marketers say personalization improves leads and purchases. Use segmentation in your email campaigns and create custom experiences for website visitors.\n\n### Step 1: Revamp Your Email Strategy\n- Use segmentation to target your messages.\n- Personalize subject lines and content.\n- Track what your audience clicks to optimize future campaigns.\n\n[IMAGE: Business owner reviewing segmented email marketing dashboard]\n\n## Optimize for Mobile-First Audiences\n\nConsumers are now mobile-first. With 63% preferring to find information on their phones and 78% of retail visits happening on smartphones, your website and campaigns need to work perfectly across all devices.\n\n### Step 2: Check and Improve Mobile Experiences\n- Test your website on mobile phones and tablets.\n- Use mobile-friendly templates in emails.\n- Reach customers with SMS or messaging apps—79% of consumers opt in for texts from businesses ([Simple Texting](https://simpletexting.com/blog/2024-texting-and-sms-marketing-statistics/)).\n\n## Leverage Video and Social Content\n\nShort-form video is king in 2026. It delivers the highest ROI for marketers and is the most popular content format. Use video on platforms where your audience spends their time, like TikTok, Instagram, and YouTube.\n\n### Step 3: Launch Video Campaigns\n- Keep videos under 2 minutes.\n- Highlight products, share stories, and use live streams.\n- Monitor which platforms drive engagement and results ([Wyzowl Video Marketing Statistics](https://www.wyzowl.com/video-marketing-statistics/)).\n\n## Embrace AI and Automation\n\nAI is shaping marketing strategies across the board. Over 92% of marketers already use SEO for traditional and AI search engines, and more than 94% plan to use AI in content creation.\n\n### Step 4: Implement AI Tools\n- Use AI for data analysis and to personalize website content.\n- Automate repetitive tasks like scheduling and reporting to focus on high-value projects.\n- Try AI-powered chatbots or voice assistants to improve customer service.\n\n## Measure and Analyze for Continuous Improvement\n\nLook at key metrics: lead quality, conversion rates, and ROI. Marketers who analyze campaign performance regularly stay ahead. 44% analyze campaign performance weekly, finding what works and doubling down.\n\n### Step 5: Set Metrics and Review Results\n- Track your conversion rates (aim for above the 2% e-commerce average).\n- Set up dashboards for web, email, and ads.\n- Adjust strategies based on weekly and monthly reports.\n\n## Build Community and Use Social Selling\n\nSocial commerce is growing fast. Facebook, Instagram, and TikTok are top channels, but building a loyal online community is crucial too: 90% of social marketers say community powers growth.\n\n### Step 6: Engage and Sell on Social Media\n- Respond quickly to comments and messages.\n- Try social shopping tools—many shoppers now buy directly in the app.\n- Test influencer partnerships for reach and trust ([Statista Social Networks](https://www.statista.com/statistics/278414/number-of-worldwide-social-network-users/)).\n\n\n## Start Growing Now\n\nGrowth in 2026 depends on making small, smart adjustments. Prioritize mobile, video, personalization, and regular performance analysis. Take the first step now and watch your business start to grow.\n\nMETA: Steps to achieve business growth in 2026. Use data-driven, actionable marketing strategies to grow your company right away."
              },
              {
                "id": "C",
                "title": "# Growth in 2026: The Key Data and Marketing Trends Driving Success",
                "metaDescription": "Explore top 2026 growth-driving marketing trends and stats to shape your business strategy for rapid success.",
                "body": "Are you asking yourself, \"How can I grow my business in 2026?\" The answer may lie in the latest marketing statistics, which reveal patterns and actionable trends to fuel your next phase of growth.\n\n## The Data Behind Business Growth in 2026\n\nThe marketing landscape is changing quickly. Growth now depends on understanding data-driven consumer behavior, choosing the right channels, and adapting to new technology. Let's dive into the numbers and what they mean for you.\n\n## Conversion Rate Optimization Takes Center Stage\n\nConversion Rate Optimization (CRO) is the second-most-used tactic among marketers (50%), following audience segmentation refinement. B2C brands like yours see email marketing driving conversion rates of 2.8%, while B2B brands get 2.4% ([FirstPageSage](https://firstpagesage.com/reports/conversion-rate-by-channel/)). The top ROI marketing channels for B2B are website, blog, and SEO, while B2C brands see email, paid social, and content marketing performing best.\n\n[IMAGE: Chart showing CRO and major marketing channels by ROI in 2026]\n\n## Mobile and Voice Search Dominate\n\nYour customers are mobile-first: 63% prefer to discover products on their phones. And mobile devices generate more than half of annual website traffic. 78% of retail e-commerce visits are now coming from smartphones. Google owns 93.9% of mobile search globally, highlighting the need for strong mobile SEO.\n\nVoice search is also rising—more than 20% of users over 16 use voice assistants. Marketers are catching on: 73.7% plan to invest more in voice search optimization this year, but fewer than 10% have started actively optimizing for it.\n\n## Organic Search: Still Essential\n\nSearch engines remain a key discovery tool—32.9% of internet users aged 16+ use them to find new brands or products. 70% of B2C marketers and 62% of B2B marketers say they understand the challenges with organic search, showing heightened awareness of SEO's changing landscape.\n\n## Emerging Technology: AI and AEO\n\nAI shifts are transforming search and content. Nearly 24% of marketers are updating their SEO tactics for AI tools like ChatGPT and Gemini. Over 92% are using SEO for both traditional and AI-powered engines. However, almost 30% have seen decreased search traffic as buyers use AI tools to research directly, not via Google.\n\n## Content and Video Marketing Trends\n\nBlogging and video content deliver real ROI. Blog posts are now among the top five content types for ROI (22.26%). 94% of marketers plan to use AI for content by next year. Short-form video is the leading format, with 49% of marketers saying it produces the best results. YouTube Shorts and TikTok have high engagement, and most users prefer videos under two minutes.\n\n## Social Media Powers Customer Growth\n\nThere are now 5.66 billion social media users worldwide. Instagram and Facebook are the most-used platforms, especially for influencer marketing and in-app sales. More than 70% of marketers are investing in these channels—and 26% aim to sell directly through platforms like Instagram Shops. Social media is now the top product discovery platform for consumers aged 18 to 44 ([DataReportal](https://datareportal.com/reports/digital-2025-global-overview-report)).\n\n## Marketing Automation and Analytics\n\n47% of marketers rely on automation for efficiency, while 93% use automation for tasks like reporting and scheduling. The most important metrics for growth are lead quality, conversion rates, and ROI. The majority of marketers feel confident using data to reach target audiences, with more than half analyzing campaign results weekly.\n\n## Email Marketing Is Still Strong\n\nEmail marketing remains in the top five ROI-driving channels—especially when used for segmentation and personalization. Segmented emails produce 30% more opens and 50% more clicks than non-segmented ones. Most marketers (75%) expect to continue or increase email investment in 2026.\n\n## Grow Smart: Use the Data and Adjust\n\nThe data is clear: growth in 2026 comes from mobile-first strategies, voice and AI-optimized content, smart use of email and social for personalization, and measuring what works. Review these trends, test them in your own industry, and invest where the evidence points.\n\nDownload the latest [HubSpot State of Marketing report](https://www.hubspot.com/state-of-marketing) to dive deeper into these trends and get ahead with your business growth plan today.\n\nMETA: Top 2026 business growth trends: mobile, video, social, and AI. Use the latest marketing stats to shape your winning strategy."
              }
            ]

          }) as unknown as T;
        }

        if (endpoint === "/select-article-draft") {
          return ({
            "success": true,
            "sessionId": "444f9130-c76e-40a6-a4a8-3e07d59639ac",
            "outputs": {
              "linkedin": "This is a great LinkedIn post about the selected draft.",
              "email": {
                "subject": "The latest on marketing",
                "previewText": "Why you shouldn't miss this...",
                "body": "Here is the body of the email.",
                "ctaLabel": "Click here"
              }
            }
          }) as unknown as T;
        }

        if (endpoint === "/webhook/publish" || endpoint === "/webhook/schedule") {
          return { success: true } as unknown as T;
        }
      } */

      // Real fetch if not purely DEV_MODE returned mock
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();

      if (data && data.success === false) {
        setError(data.message || "An error occurred during the request.");
      }
      return data;
    } catch (err: any) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    post,
    loading,
    error,
    setError
  };
}
