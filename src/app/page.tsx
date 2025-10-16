import Image from "next/image";
import HomePage from "./_components/Home";
import { Suspense } from "react";

export type User = {
  name: {
    title: string;
    first: string;
    last: string;
  };
  location: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    state: string;
    country: string;
    postcode: string;
  };
  login: {
    username: string;
  };
  email: string;
  phone: string;
};

async function getUser(): Promise<User> {
  const res = await fetch("https://randomuser.me/api/?gender=female", {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch user profile data");

  const data = await res.json();
  return data.results[0];
}

export default async function Home() {
  const user = await getUser();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <main className="scrollbar-hide">
        <HomePage data={user} />
      </main>
    </Suspense>
  );
}
