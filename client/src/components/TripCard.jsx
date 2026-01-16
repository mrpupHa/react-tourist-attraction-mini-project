import { Link } from "lucide-react";
import toast from "react-hot-toast";

export function TripCard(props) {
  const { title, description, photos, tags, url, tagClick } = props;
  return (
    <div className="relative flex flex-row pb-12 gap-10">
      <div className="flex-shrink-0">
        <img
          src={photos[0]}
          alt={title}
          className="w-[500px] h-[400px] object-cover rounded-3xl"
        />
      </div>

      <div className="flex flex-col gap-5">
        <a href={url} target="_blank" className="font-bold text-3xl">
          {title}
        </a>

        <div>
          <p className="text-lg">{description.slice(0, 100)}...</p>
          {description.length > 100 && (
            <a
              href={url}
              target="_blank"
              className="underline text-blue-500 text-lg"
            >
              อ่านต่อ
            </a>
          )}
        </div>

        <div className="flex gap-2 text-gray-600 text-lg">
          <span>หมวด</span>
          {tags.map((tag, index) => {
            const isLastTag = index === tags.length - 1;
            return (
              <span
                className="cursor-pointer"
                key={index}
                onClick={() => tagClick(tag)}
              >
                {isLastTag && "และ "}
                <span className="underline">{tag}</span>
              </span>
            );
          })}
        </div>

        <div className="flex gap-10">
          {photos.slice(1, 4).map((photo) => (
            <img
              key={photo}
              src={photo}
              alt={photo.title}
              className="w-40 h-40 object-cover rounded-xl"
            />
          ))}
        </div>

        <button
          onClick={() => {
            navigator.clipboard.writeText(url);
            toast.success("Copy ไปที่ Clipboard แล้ว");
          }}
          className="absolute right-10 bottom-10
                     text-blue-500 border border-blue-500
                     rounded-full p-3 hover:bg-blue-50"
        >
          <Link size={40} />
        </button>
      </div>
    </div>
  );
}
