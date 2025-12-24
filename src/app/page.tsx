// import { getSession, useSession } from "next-auth/react";

// export default async function Home() {
//   // const session = await getSession();
//   const { data: session } = useSession();
//   const token = session?.user?.accessToken;
//   console.log("ACCESS TOKEN IN HOME PAGE:", token);
//   console.log("SESSION IN HOME PAGE:", session);
//   return (
//     <div>
//       <h1>Welcome toTruk App</h1>
//     </div>
//   );
// }


"use client";

import { useSession } from "next-auth/react";
import { useGetUomMasterQuery } from "../api/apiSlice";

export default function Home() {
  const { data: uom } = useGetUomMasterQuery([]);
  const { data: session, status } = useSession();
  console.log("UOM DATA:", uom);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  const token = session?.user?.accessToken;

  console.log("ACCESS TOKEN IN HOME PAGE:", token);
  console.log("SESSION IN HOME PAGE:", session);

  return (
    <div>
      <h1>Welcome to Truk App</h1>
    </div>
  );
}
