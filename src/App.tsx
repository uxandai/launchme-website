import { makePage, PageProvider, type PageInfo } from "./lib/page";
import { useLiveRelease, type Release } from "./lib/release";
import { Extras, Freeze } from "./sections/Extras";
import { Footer, Get, Nav } from "./sections/Frame";
import { Hero } from "./sections/Hero";
import { Pace, Phone, Sense } from "./sections/Play";
import { Downloads, Friends, GamePage, Library, Looks, Shelves, Stores } from "./sections/Tour";

export type AppProps = { page: PageInfo; release: Release; dev?: boolean };

export function App({ page, release: baked, dev = false }: AppProps) {
  const release = useLiveRelease(baked);
  return (
    <PageProvider value={makePage(page, release, dev)}>
      <Nav />
      <main id="main">
        <Hero />
        <Library />
        <Looks />
        <Shelves />
        <Stores />
        <Downloads />
        <Pace />
        <Sense />
        <Freeze />
        <Phone />
        <Extras />
        <Friends />
        <GamePage />
        <Get />
      </main>
      <Footer />
    </PageProvider>
  );
}
