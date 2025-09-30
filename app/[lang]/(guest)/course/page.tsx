// "use client";

// import useData from "@/hooks/useData";
// import { getCoursesForCustomer } from "@/lib/data/course";
// import React from "react";
// import { AnimatePresence } from "motion/react";
// import Loading from "@/components/loading";
// import NoData from "@/components/noData";
// import CourseCard from "@/components/courseCard";
// import { useParams, useRouter, useSearchParams } from "next/navigation";

// export default function Page() {
//   const { lang } = useParams<{ lang: string }>(),
//     searchParams = useSearchParams(),
//     { data, loading } = useData({
//       func: getCoursesForCustomer,
//       args: [],
//     }),
//     router = useRouter();

//   return (
//     <AnimatePresence>
//       {loading ? (
//         <Loading />
//       ) : !data || data.length <= 0 ? (
//         <NoData />
//       ) : (
//         <div className="z-30 px-4 py-20 md:px-10 md:py-24 min-h-full grid gap-5 grid-cols-1 md:grid-cols-3 2xl:grid-cols-4 ">
//           {data.map(({ id, ...value }, i) => (
//             <CourseCard
//               key={i + ""}
//               {...{ ...value, id }}
//               label={lang == "en" ? "Enroll" : "ይመዝገቡ"}
//               action={() =>
//                 router.push(
//                   `/${lang}/courses/${id}?code=${
//                     searchParams.get("code") || ""
//                   }`
//                 )
//               }
//             />
//           ))}
//         </div>
//       )}
//     </AnimatePresence>
//   );
// }
