import { ButtonLink, Container } from "@/components/ui/primitives";
import { ArrowLeft } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <Container className="py-28 sm:py-40">
      <p className="font-mono text-sm text-fg-muted">
        <span className="text-accent">❯</span> cd {"<requested-page>"}
      </p>
      <p className="mt-1 font-mono text-sm text-warn">bash: no such file or directory</p>
      <h1 className="mt-8 font-serif text-5xl tracking-tight text-fg sm:text-6xl">Page not found.</h1>
      <p className="mt-4 max-w-md text-fg-secondary">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <ButtonLink href="/" variant="primary" className="mt-10">
        <ArrowLeft size={16} />
        Back home
      </ButtonLink>
    </Container>
  );
}
