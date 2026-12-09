import { Helmet } from 'react-helmet-async'

function SEO({
  titulo,
  descripcion = 'Cursos y recursos para enseñar, crear e innovar en el aula con tecnología, de manera simple, práctica y con propósito.'
}) {
  const tituloCompleto = titulo
    ? `${titulo} | Tecnología con Sentido`
    : 'Tecnología con Sentido'

  return (
    <Helmet>
      <title>{tituloCompleto}</title>

      <meta
        name="description"
        content={descripcion}
      />

      <meta
        property="og:title"
        content={tituloCompleto}
      />

      <meta
        property="og:description"
        content={descripcion}
      />

      <meta
        property="og:type"
        content="website"
      />
    </Helmet>
  )
}

export default SEO