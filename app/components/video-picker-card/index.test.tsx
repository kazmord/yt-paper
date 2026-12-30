import { render, screen } from '@testing-library/react';
import VideoPickerCard, { VideoPickerCardState } from './index.tsx';
import { describe, expect, it, vi } from 'vitest';
import { defaultVideo } from '../../pages/home/utils.ts';

const mockVideo = {
  title: 'Metal Gear Solid 4 was a Mistake',
  channelTitle: 'Steak Bentley',
  thumbnailUrl: 'https://i.ytimg.com/vi/93-_r0w7ykI/maxresdefault.jpg',
  url: '93-_r0w7ykI',
};

describe('Card component with a real video inside', () => {
  const setStates = vi.fn();

  it('should show the video title', () => {
    render(
      <VideoPickerCard
        video={mockVideo}
        cardIndex={0}
        states={[VideoPickerCardState.NORMAL]}
        setStates={setStates}
      />
    );

    expect(screen.getByText(mockVideo.title)).toBeInTheDocument();
  });

  it('should call setStates when clicked', () => {
    render(
      <VideoPickerCard
        video={mockVideo}
        cardIndex={0}
        states={[VideoPickerCardState.NORMAL]}
        setStates={setStates}
      />
    );

    const card = document.getElementById('video-picker-card-main-0');

    card?.click();

    expect(setStates).toHaveBeenCalledTimes(1);
  });

  it('should call setStates when trash button clicked', () => {
    render(
      <VideoPickerCard
        video={mockVideo}
        cardIndex={0}
        states={[VideoPickerCardState.NORMAL]}
        setStates={setStates}
      />
    );

    const card = document.getElementById('video-picker-card-trash-0');

    card?.click();

    expect(setStates).toHaveBeenCalledTimes(2);
  });
});

describe('Card component with a dummy video inside', () => {
  const setStates = vi.fn();

  it('should show the dummy card', () => {
    render(
      <VideoPickerCard
        video={defaultVideo}
        cardIndex={0}
        states={[VideoPickerCardState.NORMAL]}
        setStates={setStates}
      />
    );

    expect(screen.getByText('No Video')).toBeInTheDocument();
  });

  it('should not call setStates when clicked', () => {
    render(
      <VideoPickerCard
        video={defaultVideo}
        cardIndex={0}
        states={[VideoPickerCardState.NORMAL]}
        setStates={setStates}
      />
    );

    const card = document.getElementById('video-picker-card-no-video-0');

    card?.click();

    expect(setStates).toHaveBeenCalledTimes(1);
  });
});
