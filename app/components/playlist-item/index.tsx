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
      className="flex flex-row max-h-[10vh] gap-4 border p-2 justify-start"
    >
      <img className="h-full aspect-16/9" src={video.thumbnailUrl}></img>
      <div className="text-start">
        <p className="font-bold">{video.channelTitle}</p>
        <p className="line-clamp-2 h-[2lh]">{video.title}</p>
      </div>
    </button>
  );
};

export default PlaylistItem;
