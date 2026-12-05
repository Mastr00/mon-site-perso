import { describe, expect, it } from 'vitest';
import { readProjectVideo } from './media';

describe('readProjectVideo', () => {
  it('turns YouTube links into a nocookie embed', () => {
    const embed = { kind: 'youtube', src: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ' };
    expect(readProjectVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toEqual(embed);
    expect(readProjectVideo('https://youtu.be/dQw4w9WgXcQ?t=3')).toEqual(embed);
    expect(readProjectVideo('https://youtube.com/shorts/dQw4w9WgXcQ')).toEqual(embed);
  });

  it('recognises video files and animated images', () => {
    expect(readProjectVideo('https://x.supabase.co/demo.MP4')).toEqual({
      kind: 'file',
      src: 'https://x.supabase.co/demo.MP4',
    });
    expect(readProjectVideo('/images/projects/demo.gif')).toEqual({
      kind: 'image',
      src: '/images/projects/demo.gif',
    });
  });

  it('keeps the query string and fragment on local video files', () => {
    expect(readProjectVideo('/media/demo.mp4?v=2#t=4')).toEqual({
      kind: 'file',
      src: '/media/demo.mp4?v=2#t=4',
    });
  });

  it('ignores empty, unsafe or unknown values', () => {
    expect(readProjectVideo('')).toBeNull();
    expect(readProjectVideo('javascript:alert(1)')).toBeNull();
    expect(readProjectVideo('http://example.com/a.mp4')).toBeNull();
    expect(readProjectVideo('https://example.com/page')).toBeNull();
    expect(readProjectVideo('https://youtube.com/watch?v=short')).toBeNull();
  });
});
