import { redirect } from 'next/navigation';

/**
 * /projects has no page of its own on this site. The projects live in the
 * Work section of the home page, so send visitors there.
 */
export default function ProjectsRedirect() {
  redirect('/#work');
}
