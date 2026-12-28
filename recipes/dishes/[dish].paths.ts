import { dishes } from '../../data/dishes'

export default {
  paths() {
    return dishes.map((dish) => ({ params: { dish: dish.slug } }))
  }
}
