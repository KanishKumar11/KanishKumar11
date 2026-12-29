import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import React from "react";

// Placeholder page: keep it out of search until there are articles to show
export const metadata = {
  title: "Articles",
  robots: { index: false, follow: true },
};

const page = () => {
  return (
    <>
      <main className="w-full bg-light dark:bg-dark flex flex-col items-center justify-center min-h-screen">
        <Layout className="pt-16">
          <AnimatedText
            text="Currently cooking this page!"
            className="mb-16 text-6xl"
          />
        </Layout>
      </main>
    </>
  );
};

export default page;
