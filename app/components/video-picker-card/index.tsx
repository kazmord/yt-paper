import type { Video } from '../../../types/youtube.ts';

const VideoPickerCard = ({
  video,
  ...props
}: {
  video: Video;
  [prop: string]: any;
}) => {
  return (
    <button
      className="flex-1 grow bg-blue-500 hover:bg-blue-700 text-white p-4 rounded"
      onClick={props.onClick}
    >
      <div className="flex flex-col h-full justify-start">
        <img className="w-full aspect-16/9" src={video.thumbnailUrl}></img>
        <p className="text-left font-bold line-clamp-1">{video.channelTitle}</p>
        <p className="text-left line-clamp-3 h-[3lh]">{video.title}</p>
      </div>
    </button>
  );
};

export default VideoPickerCard;
