import EmailLinkHandlerClient from './email-link-client';

// This must be in a Server Component
export function generateStaticParams() {
  return [{}];
}

export default function EmailLinkHandler() {
  // Server component that renders the client component
  return <EmailLinkHandlerClient />;
}