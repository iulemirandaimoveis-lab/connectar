import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-[1440px] flex-col justify-center px-5 pt-16 md:px-10">
      <h1 className="display-l max-w-[14ch]">Esta página não está conectada a nada.</h1>
      <p className="mt-6 text-ash">O endereço pode ter mudado. Os cases continuam todos na página inicial.</p>
      <Link href="/#cases" className="mt-10 self-start rounded-full bg-amber px-6 py-3.5 font-medium text-ground-deep">
        Ver os cases
      </Link>
    </section>
  );
}
