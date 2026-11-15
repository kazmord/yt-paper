import type { Video } from '../../../types/youtube.ts';

type PlaylistItemType = {
  videos: Video[];
  vidIndex: number;
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined;
};

const PlaylistItem = ({ videos, vidIndex, onClick }: PlaylistItemType) => {
  const video = videos[vidIndex];

  return (
    <button
      onClick={onClick}
      className="flex flex-row max-h-[20vh] gap-4 border grow p-2 justify-start"
    >
      <img className="h-full aspect-16/9" src={video.thumbnailUrl}></img>
      <div className="grow">
        <p>{video.channelTitle}</p>
        <p>{video.title}</p>
      </div>
    </button>
  );
};

export default PlaylistItem;
