import { notFound } from 'next/navigation';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/notes';
import { NOTE_TAGS } from '@/types/note';
import NotesClient from './Notes.client';

const PER_PAGE = 12;

interface NotesByTagProps {
  params: Promise<{ slug: string[] }>;
}

export default async function NotesByTag({ params }: NotesByTagProps) {
  const { slug } = await params;
  const [filter] = slug;

  // The backend does not know the "all" tag, so it is never sent
  const tag = NOTE_TAGS.find((noteTag) => noteTag === filter);
  if (slug.length > 1 || (!tag && filter !== 'all')) notFound();

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', { tag, page: 1, search: '' }],
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: '', tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient perPage={PER_PAGE} tag={tag} />
    </HydrationBoundary>
  );
}
