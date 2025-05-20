import Link from "next/link";

async function ShowDetails(context) {
  const { id } = context.params;
  const res = await fetch(
    `https://api.tvmaze.com/shows/${id}?embed[]=episodes&embed[]=cast`
  );
  const show = await res.json();
  return (
    <div className="container mx-auto p-4 flex flex-col gap-8">
      <h1 className="text-3xl font-bold">{show.name}</h1>
      <div className="flex gap-8">
        <img
          src={show.image.medium}
          alt={`Cover Image of ${show.name}`}
          className="rounded-lg shadow-md"
        />
        <div>
          <h2 className="text-xl font-semibold underline">Details</h2>
          <ul>
            <li>Type: {show.type}</li>
            <li>Language: {show.language}</li>
            <li>Genres: {show.genres.join(", ")}</li>
            <li>Status: {show.status}</li>
            <li>Runtime: {show.runtime} minutes</li>
            <li>Premiered: {show.premiered}</li>
            {show.ended && <li>Ended: {show.ended}</li>}
            <li>
              Schedule: {show.schedule.time} on {show.schedule.days.join(", ")}
            </li>
            <li>Rating: {show.rating.average}</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold underline">Show Summary</h2>
        <p dangerouslySetInnerHTML={{ __html: show.summary }}></p>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold underline">Cast</h2>
        <ul>
          {show._embedded.cast.map((member) => (
            <li key={member.person.id}>
              <span className="font-bold">{member.person.name}</span> as{" "}
              <span className="italic">{member.character.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold underline">Episodes</h2>
        <ul className="grid grid-cols-4 gap-4">
          {show._embedded.episodes.map((episode) => (
            <li
              key={episode.id}
              className="border border-black text-center p-4 rounded-xl"
            >
              <span className="font-bold">{episode.name}</span> <br /> Season{" "}
              {episode.season} Episode {episode.number}
            </li>
          ))}
        </ul>
      </div>
      <Link href="/shows">
        <p className="text-blue-500 hover:bg-blue-500 hover:text-white border border-blue-500 w-fit p-2 rounded-lg">
          Back to shows list
        </p>
      </Link>
    </div>
  );
}

export default ShowDetails;
