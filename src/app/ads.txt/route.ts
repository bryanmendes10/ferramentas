import { adsenseConfig } from "@/lib/site-config";

export async function GET() {
  const publisherId = adsenseConfig.clientId.replace("ca-pub-", "");

  const content = adsenseConfig.enabled
    ? `google.com, pub-${publisherId}, DIRECT, f08c47fec0942fa0`
    : `# Configure NEXT_PUBLIC_ADSENSE_CLIENT_ID no .env\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
