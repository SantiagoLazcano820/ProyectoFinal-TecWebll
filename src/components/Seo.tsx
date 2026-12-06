// Librería SEO
import { Helmet } from 'react-helmet-async'

// Props SEO
interface Props {
  title: string
  description: string
  privatePage?: boolean
}

const Seo = ({ title, description, privatePage = false }: Props) => {

  return (
    <Helmet>

      <title>{`${title} | Imperial Hotel`}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        property="og:title"
        content={`${title} | Imperial Hotel`}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:image"
        content={`${window.location.origin}/hotel.jpg`}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        name="robots"
        content={privatePage ? 'noindex, nofollow' : 'index, follow'}
      />

    </Helmet>
  )
}

export default Seo