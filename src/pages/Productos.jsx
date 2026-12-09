import ItemListContainer from '../components/ItemListContainer'
import SEO from '../components/SEO'

function Productos() {
  return (
    <>
      <SEO
        titulo="Cursos"
        descripcion="Explorá nuestros cursos de inteligencia artificial, programación, robótica educativa y ciudadanía digital."
      />

      <ItemListContainer />
    </>
  )
}

export default Productos