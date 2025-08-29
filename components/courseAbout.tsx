import { cn } from "@/lib/utils";
import { Share2 } from "lucide-react";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function CourseAbout({ data }: { data: string }) {
  const { lang } = useParams<{ lang: string }>(),
    [more, setMore] = useState(false);

  return (
    <div className="">
      <div className="pb-5 grid grid-cols-[1fr_auto] items-center">
        <p className="md:text-2xl font-extrabold">
          {lang == "en" ? "About the Course" : "ስለ ትምህርቱ"}
        </p>
        <button className="btn-light-primary px-5 flex gap-2 items-center">
          <Share2 className="size-5" />{" "}
          <span className="">{lang == "en" ? "share" : "አጋራ"}</span>
        </button>
      </div>
      <div className="">
        <p className={cn(more ? "" : "line-clamp-3")}>{data}</p>
        <button
          onClick={() => setMore((prev) => !prev)}
          className="text-primary-500"
        >
          {more
            ? lang == "en"
              ? "hide more"
              : "የበለጠ ደብቅ"
            : lang == "en"
            ? "show more"
            : "ተጨማሪ አሳይ"}
        </button>
      </div>
    </div>
  );
}
