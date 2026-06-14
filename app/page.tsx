import { AlmanacPanel, CategoryStrip, Footer, Header, Hero, PostList, Sidebar, ToolGrid } from "./components";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <CategoryStrip />
      <main className="container main-layout">
        <div>
          <AlmanacPanel />
          <ToolGrid />
          <PostList />
        </div>
        <Sidebar />
      </main>
      <Footer />
    </>
  );
}
