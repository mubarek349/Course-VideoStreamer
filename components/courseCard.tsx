"use client";

import { Course, User } from "@prisma/client";
import { ChartBarIncreasing, Clock, Logs, Play } from "lucide-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";

export default function CourseCardAffiliate({
  id,
  titleEn,
  titleAm,
  instructor,
  aboutEn,
  aboutAm,
  thumbnail,
  level,
  duration,
  _count: { activity },
  label,
  action,
  price,
}: Omit<
  Course,
  | "video"
  | "currency"
  | "language"
  | "access"
  | "certificate"
  | "instructorRate"
  | "sellerRate"
  | "affiliateRate"
  | "price"
> & {
  price: number;
  instructor: Pick<User, "firstName" | "fatherName">;
  _count: { activity: number };
  label: string;
  action: () => void;
}) {
  const searchParams = useSearchParams(),
    { lang } = useParams<{ lang: string }>();

  return (
    <div className="z-0 relative bg-background  rounded-md overflow-hidden  ">
      <Link
        href={`/courses/${id}?code=${searchParams.get("code") || ""}`}
        style={{
          backgroundImage: `url('${thumbnail}')`,
        }}
        className="aspect-video bg-cover bg-center bg-no-repeat grid place-content-center=  "
      >
        <div className="bg-foreground/10 grid place-content-center">
          <div className="p-4 bg-foreground/50 rounded-full">
            <Play className="size-4 stroke-background fill-background" />
          </div>
        </div>
      </Link>
      <div className="px-4 divide-y divide-primary-300">
        <div className="py-2 grid gap-2 grid-rows-[auto_auto_1fr]  ">
          <Link
            href={`/courses/${id}?code=${searchParams.get("code") || ""}`}
            className="text-lg font-semibold "
          >
            {lang == "en" ? titleEn : titleAm}
          </Link>
          <p className="space-x-2">
            <span className="">{lang == "en" ? "course by" : "ኮርስ "}</span>
            <span className="font-bold">
              {lang == "en" ? "" : "በ"}
              {instructor.firstName} {instructor.fatherName}
            </span>
          </p>
          <p className="py-2 text-sm text-balance text-primary-600 ">
            {lang == "en" ? aboutEn : aboutAm}
          </p>
        </div>
        <div className="py-2 grid grid-cols-3">
          <div className="text-center">
            <p className="flex gap-2">
              <ChartBarIncreasing className="size-5" />
              <span className="text-primary-600">
                {lang == "en" ? "level" : "ደረጃ"}
              </span>
            </p>
            <p className="">{level}</p>
          </div>
          <div className="text-center">
            <p className="flex gap-2">
              <Clock className="size-5" />
              <span className="text-primary-600">
                {lang == "en" ? "duration" : "ቆይታ"}
              </span>
            </p>
            <p className="">{duration}</p>
          </div>
          <div className="text-center">
            <p className="flex gap-2">
              <Logs className="size-5" />
              <span className="text-primary-600">
                {lang == "en" ? "activities" : "እንቅስቃሴዎች"}
              </span>
            </p>
            <p className="">{activity}</p>
          </div>
        </div>
        <div className="py-2 grid">
          <button onClick={action} className="btn-light-primary">
            {label}
          </button>
        </div>
      </div>
      <div className="absolute top-2 right-2 px-2 bg-danger rounded-full test-shado ">
        {price ? `${price} ETB` : "Free "}
      </div>
    </div>
  );
}
