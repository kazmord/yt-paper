import type { Video } from '../../../types/youtube.ts';

type PlaylistItemType = {
  video: Video;
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined;
};

const PlaylistItem = ({ video, onClick }: PlaylistItemType) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-row max-h-[10vh] gap-4 border p-2 justify-start"
    >
      <img className="h-full aspect-video" src={video.thumbnailUrl}></img>
      <div className="text-start">
        <p className="font-bold">{video.channelTitle}</p>
        <p className="line-clamp-2 h-[2lh]">{video.title}</p>
      </div>
    </button>
  );
};

export default PlaylistItem;
