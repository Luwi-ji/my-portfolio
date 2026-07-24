export default function Footer() {
  return (
    <footer className="border-t border-border-default px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="font-mono text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Luwiji
          </p>
          <p className="font-mono text-xs text-text-muted">
            Stay curious. Stay ethical. Stay secure.
          </p>
        </div>
      </div>
    </footer>
  );
}
