const HATEOAS = async (entity, data) => {
  const result = data.map((item) => {
    return {
      travel: item,
      links: [
        {
          href: `http://localhost:5000/${entity}/${item.id}`
        }
      ]
    }
  }).slice(0, 4)

  const total = data.length
  const dataWithHateoas = {
    total,
    result
  }
  return dataWithHateoas
}
export default HATEOAS
