import React from "react";
import Link from "next/link";

const Shows = async () => {
  const response = await fetch("https://api.tvmaze.com/shows");
  const shows = await response.json();

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-2xl font-bold my-6">TV SHOWS</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shows.map((show) => (
          <div className="bg-gray-100 rounded-lg shadow-lg p-4 hover:shadow-2xl transition-shadow border border-gray-600 flex flex-col gap-2">
            <div className="flex gap-4">
              <div>
                {show.image && (
                  <div>
                    <img
                      src={show.image.medium}
                      alt={`Cover image of ${show.name}`}
                      className="rounded-lg"
                    />
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <div>
                  <Link
                    href={`/shows/${show.id}`}
                    className="text-xl font-bold"
                  >
                    {show.name}
                  </Link>
                </div>
                <div className="">
                  <div className="text-sm text-gray-600">Type: {show.type}</div>
                  <div className="text-sm text-gray-600">
                    Language: {show.language}
                  </div>
                  <div className="text-sm text-gray-600">
                    Genre: {show.genres.join(", ")}
                  </div>
                  <div className="text-sm text-gray-600">
                    Status: {show.status}
                  </div>
                  <div className="text-sm text-gray-600">
                    Schedule: {show.schedule.time} on{" "}
                    {show.schedule.days.join(", ")}
                  </div>
                  <div className="text-sm text-gray-600">
                    Rating: {show.rating.average}
                  </div>{" "}
                  {show.network && (
                    <div className="text-sm text-gray-600">
                      Network: {show.network.name} {show.network.code}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="">
              Summary:
              <span className="text-sm text-gray-600 line-clamp-3 overflow-ellipsis">
                {show.summary.replace(/<[^>]+>/g, "")}
              </span>{" "}
              {show.officialSite && (
                <div>
                  <Link
                    href={`shows/${show.id}`}
                    className="text-xl font-semibold text-blue-600"
                  >
                    Read More
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shows;
