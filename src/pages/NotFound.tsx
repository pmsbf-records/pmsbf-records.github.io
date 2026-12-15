import { ButtonLink } from '../components/Button'
import { Container } from '../components/Layout'
import { NOT_FOUND } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <Container className="flex min-h-[70svh] flex-col items-center justify-center pt-32 text-center">
      <p className="font-display text-[7rem] leading-none font-semibold sm:text-[10rem]">404</p>
      <h1 className="font-display mt-4 text-[2.2rem] font-semibold sm:text-[3rem]">{NOT_FOUND.title}</h1>
      <p className="mt-3 max-w-md text-[1.05rem] text-muted">{NOT_FOUND.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/">{NOT_FOUND.home}</ButtonLink>
        <ButtonLink to="/music" variant="secondary">
          {NOT_FOUND.browse}
        </ButtonLink>
      </div>
    </Container>
  )
}
